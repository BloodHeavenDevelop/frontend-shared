<script lang="ts">
import Terminal from '../../../designs/terminal/Button.vue';
import Workspace from '../../../designs/workspace/Button.vue';
import { defineDesignComponent } from '../../../theme/design-component';

// One public `<UiButton>`, one implementation per design — see theme/design-component.ts.
export default defineDesignComponent('UiButton', { terminal: Terminal, workspace: Workspace });
</script>
