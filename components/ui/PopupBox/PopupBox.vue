<script lang="ts">
import Terminal from '../../../designs/terminal/PopupBox.vue';
import Workspace from '../../../designs/workspace/PopupBox.vue';
import { defineDesignComponent } from '../../../theme/design-component';

// One public `<UiPopupBox>`, one implementation per design — see theme/design-component.ts.
export default defineDesignComponent('UiPopupBox', { terminal: Terminal, workspace: Workspace });
</script>
