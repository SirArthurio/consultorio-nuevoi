import { Component, inject, signal } from '@angular/core';
import { DropdownModule } from 'primeng/dropdown';
import { Calendar } from 'primeng/calendar';
import { FormSecretaria } from './form-secretaria';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { PasswordModule } from 'primeng/password';
import { InputText } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { FormErroresMsg } from '@core/shared/service/form-errors.service';
import { CreacionComponent } from '@core/shared/components/creacion/creacion.component';
import {
  opcionesEstadoCivil,
  opcionesSexo,
  tiposDocumento,
  tiposSangre,
} from '@core/shared/constants';
import { VerificacionFechasLimiteService } from '@core/shared/service/VerficacionFechasLimites.service';
import { SoloNumerosDirective } from '@core/directives/solo-numeros.directive';
import { Secretariastore } from '../../store/secretaria.store';
import { MessageService, ConfirmationService } from 'primeng/api';
import { ConfirmDialog } from 'primeng/confirmdialog';
import { Toast } from 'primeng/toast';
import { throwError } from 'rxjs';
import { DTOReceiveSecretarie, receiveConfirmacion } from '@core/shared/types';
import { DialogModule } from 'primeng/dialog';

@Component({
  selector: 'app-crear-secretaria',
  imports: [
    DropdownModule,
    DialogModule,
    Calendar,
    CommonModule,
    ReactiveFormsModule,
    PasswordModule,
    InputText,
    ButtonModule,
    CreacionComponent,
    SoloNumerosDirective,
    ConfirmDialog,
    Toast,
  ],
  templateUrl: './crear-secretaria.component.html',
  styleUrl: './crear-secretaria.component.scss',
  providers: [MessageService, ConfirmationService],
})
export default class CrearSecretariaComponent {
  private messageService = inject(MessageService);
  public edadadService = inject(VerificacionFechasLimiteService);
  public documentTypes = tiposDocumento;
  private confirmationService = inject(ConfirmationService);
  public lista: receiveConfirmacion<string>[] = [];
  public isLoading = signal<boolean>(false);
  form = new FormSecretaria();
  private _formErrorService = inject(FormErroresMsg);
  fechasValidacion = inject(VerificacionFechasLimiteService);
  secretariaStore = inject(Secretariastore);
  isEdit = signal<boolean>(false);
  genres = opcionesSexo;
  maritalStatuses = opcionesEstadoCivil;
  bloodTypes = tiposSangre;
  max = this.fechasValidacion.VerificacionMayor18Edad();
  min = this.fechasValidacion.VerificacionMenor80Edad();
  onSubmit() {
    if (this.form.valid) {
      console.log('Secretaria registrada:', this.form.value);
    } else {
      this._formErrorService.getErroresForm(this.form);
    }
  }
  async enviarDatos() {
    try {
      this.isLoading.set(true);
      const data = await this.secretariaStore.createSecretaria(
        this.form.getModel()
      );
      if (!data) throwError;
      this.agregarALista(data.data);

      this.confirmationService.confirm({
        key: 'confirm-resumen',
        header: 'Secretaria creado exitosamente',
        message: 'Resumen de datos del médico:',
        icon: 'pi pi-check-circle text-green-500 text-2xl',
        acceptButtonProps: {
          label: 'Aceptar',
        },
      });

      this.messageService.add({
        severity: 'success',
        summary: 'Éxito',
        detail: 'Secretaria fue creado correctamente',
        life: 3000,
      });

      this.form.reset();
    } catch (error) {
      throw error;
    } finally {
      this.isLoading.set(false);
    }
  }
  confirmarDatos() {
    console.log('confirmar');
    this.confirmationService.confirm({
      message: 'Estas seguro de crear esta secretaria?',
      header: 'Confirmar',
      closable: true,
      closeOnEscape: true,
      icon: 'pi pi-exclamation-triangle',
      rejectButtonProps: {
        label: 'Cancelar',
        severity: 'secondary',
        outlined: true,
      },
      acceptButtonProps: {
        label: 'Guardar',
      },
      accept: () => {
        this.enviarDatos();
      },
      reject: () => {
        this.messageService.add({
          severity: 'error',
          summary: 'Rejected',
          detail: 'You have rejected',
          life: 3000,
        });
      },
    });
  }
  validarDatosCreacion() {
    if (this.form.valid) {
      this.confirmarDatos();
    } else {
      this._formErrorService.getErroresForm(this.form);
      this.messageService.add({
        severity: 'error',
        summary: 'error',
        detail: `${this._formErrorService.getErroresForm(this.form)}`,
        life: 3000,
      });
    }
  }
  editar() {}

  accionArealizar() {
    console.log('accion');
    if (this.isEdit()) {
      this.editar();
    } else {
      this.validarDatosCreacion();
    }
  }
  agregarALista(secretaria: DTOReceiveSecretarie) {
    this.lista = [
      { name: 'nombre', value: secretaria.name },
      { name: 'apellido', value: secretaria.lastName },
      { name: 'Tipo Dcomuento', value: secretaria.documentType },
      { name: 'genre', value: secretaria.genre },
      { name: 'documentNumber', value: secretaria.documentNumber.toString() },
      { name: 'birthPlace', value: secretaria.birthPlace },
      { name: 'dateOfBirth', value: secretaria.dateOfBirth.toString() },
    ];
  }
}
