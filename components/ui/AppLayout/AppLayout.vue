<script lang="ts">
import Terminal from '../../../designs/terminal/AppLayout.vue';
import Workspace from '../../../designs/workspace/AppLayout.vue';
import { defineDesignComponent } from '../../../theme/design-component';

// One public `<UiAppLayout>`, one implementation per design — see theme/design-component.ts.
export default defineDesignComponent('UiAppLayout', { terminal: Terminal, workspace: Workspace });
</script>
