import { addons } from '@storybook/manager-api';
import theme from './theme';

// Light manager chrome + First Tech branding. (The story canvas still defaults to Dark via
// preview.tsx; use the toolbar theme toggle to view stories in Light.)
addons.setConfig({ theme });
