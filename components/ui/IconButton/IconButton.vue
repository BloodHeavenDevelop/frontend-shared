<script lang="ts">
import Terminal from '../../../designs/terminal/IconButton.vue';
import Workspace from '../../../designs/workspace/IconButton.vue';
import { defineDesignComponent } from '../../../theme/design-component';

// One public `<UiIconButton>`, one implementation per design — see theme/design-component.ts.
export default defineDesignComponent('UiIconButton', { terminal: Terminal, workspace: Workspace });
</script>
