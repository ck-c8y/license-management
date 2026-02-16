import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { FormsModule } from '@c8y/ngx-components';
import { LicenseManagementPluginConfig } from '../license-plugin.model';

@Component({
  selector: 'c8y-license-plugin',
  template: `
    <div class="p-16">
      <h1>Sample-plugin</h1>
      <p class="text">{{ config?.text || 'No text' }}</p>
      <small>My context is: {{ config?.device?.name || 'No context' }}</small>
    </div>
  `,
  styleUrls: ['./license-widget.component.css'],
  standalone: true,
  imports: [CommonModule, FormsModule]
})
export class LicenseManagementPluginComponent {
  @Input() config: LicenseManagementPluginConfig;
}
