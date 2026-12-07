<script lang="ts">
import Terminal from '../../../designs/terminal/AppBody.vue';
import Workspace from '../../../designs/workspace/AppBody.vue';
import { defineDesignComponent } from '../../../theme/design-component';

// One public `<UiAppBody>`, one implementation per design — see theme/design-component.ts.
export default defineDesignComponent('UiAppBody', { terminal: Terminal, workspace: Workspace });
</script>
