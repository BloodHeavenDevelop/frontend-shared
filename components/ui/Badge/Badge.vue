<script lang="ts">
import Terminal from '../../../designs/terminal/Badge.vue';
import Workspace from '../../../designs/workspace/Badge.vue';
import { defineDesignComponent } from '../../../theme/design-component';

// One public `<UiBadge>`, one implementation per design — see theme/design-component.ts.
export default defineDesignComponent('UiBadge', { terminal: Terminal, workspace: Workspace });
</script>
