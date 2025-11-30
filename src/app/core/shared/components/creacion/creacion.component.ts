import { Component, inject, input, output } from '@angular/core';
import { logo } from '@assets/image/shared';
import { receiveConfirmacion } from '@core/shared/types';
import { MessageService, ConfirmationService } from 'primeng/api';
import { ConfirmDialog } from 'primeng/confirmdialog';
import { Toast, ToastModule } from 'primeng/toast';
import { ResumenDatosComponent } from 'src/app/features/shared/components/resumen-datos/resumen-datos.component';
import { ProgressSpinner } from 'primeng/progressspinner';

@Component({
  selector: 'app-creacion',
  imports: [ToastModule, ProgressSpinner],
  templateUrl: './creacion.component.html',
  styleUrl: './creacion.component.scss',
  providers: [MessageService, ConfirmationService],
})
export class CreacionComponent {
  public nombre = input<string>('');
  public isEdit = input<boolean>(false);
  public cargando = input<boolean>(false);
  public list = input<receiveConfirmacion<string>[]>([]);
  private confirmationService = inject(ConfirmationService);
  private messageService = inject(MessageService);

  public accionARealizar = output();
  logoCreate = logo;
  avisar() {
    this.accionARealizar.emit();
  }
}
