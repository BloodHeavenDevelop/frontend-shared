<script lang="ts">
import Terminal from '../../../designs/terminal/Toast.vue';
import Workspace from '../../../designs/workspace/Toast.vue';
import { defineDesignComponent } from '../../../theme/design-component';

// One public `<UiToast>`, one implementation per design — see theme/design-component.ts.
export default defineDesignComponent('UiToast', { terminal: Terminal, workspace: Workspace });
</script>
