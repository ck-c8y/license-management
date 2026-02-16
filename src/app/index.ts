import {
  DynamicWidgetDefinition,
  hookNavigator,
  hookRoute,
  hookWidget,
  NavigatorNode,
  NavigatorNodeData
} from '@c8y/ngx-components';
import {
  exportConfigWithDevice,
  importConfigWithDevice
} from '@c8y/ngx-components/widgets/import-export-config';
import { gettext } from '@c8y/ngx-components/gettext';
import { assetPaths } from '../assets/assets';
import { CODEX_HOOK_LINKS } from './license-plugin.model';
import { LicenseManagementPluginConfigComponent } from './widget/license-widget-config.component';
import { LicenseManagementPluginComponent } from './widget/license-widget.component';

export const licensePluginWidgetDefinition = {
  id: 'angular.widget.plugin',
  label: gettext('License management widget'),
  description: gettext('License management added via Module Federation'),
  component: LicenseManagementPluginComponent,
  configComponent: LicenseManagementPluginConfigComponent,
  previewImage: assetPaths.previewImage,
  data: {
    schema: () =>
      import('c8y-schema-loader?interfaceName=LicenseManagementPluginConfig!./license-plugin.model'),
    export: exportConfigWithDevice,
    import: importConfigWithDevice,
    settings: {
      noNewWidgets: false
    }
  }
} satisfies DynamicWidgetDefinition;

export const licensePluginWidgetProviders = [hookWidget(licensePluginWidgetDefinition)];

export const licensePluginViewProviders = [
  hookRoute({
    path: 'codex-hook-links',
    loadComponent: () => import('./view/license-view.component').then(m => m.LicenseViewComponent)
  }),
  hookNavigator(
    new NavigatorNode({
      priority: -1,
      path: 'codex-hook-links',
      icon: 'navigation',
      label: CODEX_HOOK_LINKS
    } as NavigatorNodeData)
  )
];
