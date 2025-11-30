import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PanelModule } from 'primeng/panel';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { TooltipModule } from 'primeng/tooltip';

interface MedicalOrder {
  id?: number;
  typeMedicalOrder: string;
  observations?: string;
}

@Component({
  selector: 'app-medical-order-section',
  standalone: true,
  imports: [
    CommonModule,
    PanelModule,
    CardModule,
    ButtonModule,
    TagModule,
    TooltipModule,
  ],
  template: `
    <p-panel [header]="title" [toggleable]="true">
      <ng-template pTemplate="header">
        <div class="flex items-center gap-2 w-full">
          <i [class]="'pi ' + icon + ' ' + iconColor"></i>
          <span>{{ title }}</span>
          <p-tag
            [value]="orders.length.toString()"
            [severity]="severity"
            class="ml-auto"
          />
        </div>
      </ng-template>

      <div *ngIf="orders.length > 0; else noOrders" class="flex flex-col gap-2">
        <p-card
          *ngFor="let order of orders; trackBy: trackById"
          [class]="'border-1 ' + borderColor"
        >
          <div class="text-sm mb-3">
            {{ order.observations || 'Sin observaciones' }}
          </div>
          <div
            [class]="
              'grid gap-2 ' +
              (showOptionsButton ? 'grid-cols-3' : 'grid-cols-2')
            "
          >
            <p-button
              (click)="
                onDownload.emit({
                  type: order.typeMedicalOrder,
                  id: order.id?.toString()!
                })
              "
              icon="pi pi-download"
              [text]="true"
              [severity]="severity"
              pTooltip="Descargar PDF"
            />
            <p-button
              (click)="
                onView.emit({
                  type: order.typeMedicalOrder,
                  id: order.id?.toString()!
                })
              "
              icon="pi pi-eye"
              [text]="true"
              [severity]="severity"
              pTooltip="Ver PDF"
            />
            <p-button
              *ngIf="showOptionsButton"
              (click)="onOptions.emit({ id: order.id! })"
              icon="pi pi-cog"
              [text]="true"
              [severity]="severity"
              pTooltip="Opciones"
            />
          </div>
        </p-card>
      </div>

      <ng-template #noOrders>
        <div class="text-center py-4">
          <i [class]="'pi ' + icon + ' text-4xl mb-2 ' + emptyIconColor"></i>
          <p class="text-sm text-color-secondary">{{ emptyMessage }}</p>
        </div>
      </ng-template>
    </p-panel>
  `,
})
export class MedicalOrderSectionComponent {
  @Input() title: string = '';
  @Input() icon: string = '';
  @Input() orders: MedicalOrder[] = [];
  @Input() severity: 'success' | 'info' | 'danger' | 'secondary' = 'success';
  @Input() borderColor: string = '';
  @Input() emptyMessage: string = '';
  @Input() showOptionsButton: boolean = false;

  @Output() onDownload = new EventEmitter<{ type: string; id: string }>();
  @Output() onView = new EventEmitter<{ type: string; id: string }>();
  @Output() onOptions = new EventEmitter<{ id: number }>();

  get iconColor(): string {
    const colors = {
      success: 'text-green-500',
      info: 'text-purple-500',
      secondary: 'text-orange-500',
      danger: 'text-red-500',
    };
    return colors[this.severity] || '';
  }

  get emptyIconColor(): string {
    const colors = {
      success: 'text-green-300',
      info: 'text-purple-300',
      secondary: 'text-orange-300',
      danger: 'text-red-300',
    };
    return colors[this.severity] || '';
  }

  trackById(index: number, order: MedicalOrder): number {
    return order.id || index;
  }
}
