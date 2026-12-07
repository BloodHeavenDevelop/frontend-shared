<script lang="ts">
import Terminal from '../../../designs/terminal/SegmentedControl.vue';
import Workspace from '../../../designs/workspace/SegmentedControl.vue';
import { defineDesignComponent } from '../../../theme/design-component';

// One public `<UiSegmentedControl>`, one implementation per design — see theme/design-component.ts.
export default defineDesignComponent('UiSegmentedControl', { terminal: Terminal, workspace: Workspace });
</script>
