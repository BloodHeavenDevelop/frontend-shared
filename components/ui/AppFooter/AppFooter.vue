<script lang="ts">
import Terminal from '../../../designs/terminal/AppFooter.vue';
import Workspace from '../../../designs/workspace/AppFooter.vue';
import { defineDesignComponent } from '../../../theme/design-component';

// One public `<UiAppFooter>`, one implementation per design — see theme/design-component.ts.
export default defineDesignComponent('UiAppFooter', { terminal: Terminal, workspace: Workspace });
</script>
