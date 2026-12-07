<script lang="ts">
import Terminal from '../../../designs/terminal/AppHeader.vue';
import Workspace from '../../../designs/workspace/AppHeader.vue';
import { defineDesignComponent } from '../../../theme/design-component';

// One public `<UiAppHeader>`, one implementation per design — see theme/design-component.ts.
export default defineDesignComponent('UiAppHeader', { terminal: Terminal, workspace: Workspace });
</script>
