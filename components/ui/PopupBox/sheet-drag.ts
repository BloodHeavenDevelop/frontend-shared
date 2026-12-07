import { onBeforeUnmount, watch } from 'vue';
import type { Ref } from 'vue';

/**
 * Drag-down-to-close for a bottom sheet (mobility § M14 / § M4.3).
 *
 * Below 768 px every `.hm-modal` is a bottom sheet with a drawn handle; this makes
 * the handle honest. A touch that starts while the sheet (and whatever it started
 * in) is scrolled to the top, and whose first movement is downward, moves the
 * sheet with the finger. Released past `CLOSE_DISTANCE`, or flicked, the sheet
 * closes; otherwise it springs back. A first movement upward or sideways is left
 * to the browser, so the sheet's content still scrolls.
 *
 * Touch events, not pointer events: once the browser claims a touch for panning it
 * cancels the pointer stream, and only a non-passive `touchmove` can keep it.
 */

const PHONE = '(max-width: 768px)';
const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';
/** px a slow drag must cover to close. */
const CLOSE_DISTANCE = 96;
/** px/ms; a flick this fast closes after a short travel (the value vaul uses). */
const CLOSE_VELOCITY = 0.4;
const FLICK_MIN_DISTANCE = 24;
/** px before the gesture's direction is decided. */
const SLOP = 6;
/** ms of recent movement the release velocity is measured over. */
const VELOCITY_WINDOW = 100;

type DragState = 'idle' | 'pending' | 'dragging';

/** True when any scroller between the touch target and the sheet is off its top. */
const isScrolledWithin = (target: EventTarget | null, sheet: HTMLElement): boolean => {
  let node = target instanceof Element ? target : null;
  while (node && node !== sheet.parentElement) {
    if (node.scrollTop > 0) return true;
    node = node.parentElement;
  }
  return false;
};

export function useSheetDrag(
  sheet: Ref<HTMLElement | null | undefined>,
  onClose: () => void,
  enabled: () => boolean = () => true,
): void {
  let state: DragState = 'idle';
  let startX = 0;
  let startY = 0;
  let offset = 0;
  /** Recent (offset, time) samples — the release speed is the finger's speed at the
   *  end of the gesture, not the average since it landed (a pause, then a flick). */
  let samples: { y: number; t: number }[] = [];

  const setOffset = (el: HTMLElement, px: number, animate: boolean) => {
    const motion = animate && !window.matchMedia(REDUCED_MOTION).matches;
    el.style.transition = motion ? 'transform 0.2s ease-out' : 'none';
    el.style.transform = px > 0 ? `translateY(${px}px)` : '';
  };

  const onStart = (event: TouchEvent) => {
    const el = sheet.value;
    state = 'idle';
    if (!el || event.touches.length !== 1 || !enabled()) return;
    if (!window.matchMedia(PHONE).matches) return;
    if (isScrolledWithin(event.target, el)) return;
    const touch = event.touches[0]!;
    startX = touch.clientX;
    startY = touch.clientY;
    offset = 0;
    samples = [{ y: 0, t: event.timeStamp }];
    state = 'pending';
  };

  const onMove = (event: TouchEvent) => {
    const el = sheet.value;
    if (!el || state === 'idle') return;
    const touch = event.touches[0]!;
    const dx = touch.clientX - startX;
    const dy = touch.clientY - startY;
    if (state === 'pending') {
      if (Math.abs(dx) < SLOP && Math.abs(dy) < SLOP) return;
      if (dy <= 0 || Math.abs(dx) > Math.abs(dy)) {
        state = 'idle';
        return;
      }
      state = 'dragging';
    }
    event.preventDefault();
    offset = Math.max(0, dy);
    samples.push({ y: offset, t: event.timeStamp });
    while (samples.length > 2 && event.timeStamp - samples[0]!.t > VELOCITY_WINDOW) samples.shift();
    setOffset(el, offset, false);
  };

  const onEnd = (event: TouchEvent) => {
    const el = sheet.value;
    const wasDragging = state === 'dragging';
    state = 'idle';
    if (!el || !wasDragging) return;
    const first = samples[0]!;
    const last = samples[samples.length - 1]!;
    const velocity = (last.y - first.y) / Math.max(1, last.t - first.t);
    const shouldClose =
      event.type === 'touchend' &&
      (offset >= CLOSE_DISTANCE || (offset >= FLICK_MIN_DISTANCE && velocity >= CLOSE_VELOCITY));
    if (!shouldClose) {
      setOffset(el, 0, true);
      return;
    }
    onClose();
    // If the owner kept the sheet open (it may veto a close), put it back.
    window.setTimeout(() => {
      if (el.isConnected) setOffset(el, 0, true);
    }, 250);
  };

  const attach = (el: HTMLElement) => {
    el.addEventListener('touchstart', onStart, { passive: true });
    el.addEventListener('touchmove', onMove, { passive: false });
    el.addEventListener('touchend', onEnd);
    el.addEventListener('touchcancel', onEnd);
  };

  const detach = (el: HTMLElement) => {
    el.removeEventListener('touchstart', onStart);
    el.removeEventListener('touchmove', onMove);
    el.removeEventListener('touchend', onEnd);
    el.removeEventListener('touchcancel', onEnd);
  };

  watch(
    sheet,
    (el, previous) => {
      if (previous) detach(previous);
      if (el) attach(el);
    },
    { flush: 'post' },
  );

  onBeforeUnmount(() => {
    if (sheet.value) detach(sheet.value);
  });
}
