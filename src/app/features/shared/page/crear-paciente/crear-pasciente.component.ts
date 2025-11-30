import { Component, inject, OnInit, signal } from '@angular/core';
import { DropdownModule } from 'primeng/dropdown';
import { FormPaciente } from './form-paciente';
import { Calendar } from 'primeng/calendar';
import { ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CreacionComponent } from '@core/shared/components/creacion/creacion.component';
import { ConfirmDialog } from 'primeng/confirmdialog';
import { Toast } from 'primeng/toast';
import { MessageService, ConfirmationService } from 'primeng/api';
import {
  DTOReceivePatient,
  EPS,
  receiveConfirmacion,
} from '@core/shared/types';
import { PacienteStore } from '../../store/paciente.store';
import { FormErroresMsg } from '@core/shared/service/form-errors.service';
import { FormAfiliation } from './form-afiliation';
import {
  opcionesEstadoCivil,
  opcionesSexo,
  tiposDocumento,
  tiposSangre,
} from '@core/shared/constants';
import { Dialog } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { SoloNumerosDirective } from '@core/directives/solo-numeros.directive';
import { VerificacionFechasLimiteService } from '@core/shared/service/VerficacionFechasLimites.service';
import { EpsStore } from '../../store/eps.store';
import { ResumenDatosComponent } from '../../components/resumen-datos/resumen-datos.component';

@Component({
  selector: 'app-crear-pasciente',
  imports: [
    DropdownModule,
    Calendar,
    ReactiveFormsModule,
    CommonModule,
    CreacionComponent,
    ConfirmDialog,
    Toast,
    Dialog,
    InputTextModule,
    SoloNumerosDirective,
    ResumenDatosComponent,
  ],
  templateUrl: './crear-paciente.component.html',
  styleUrl: './crear-paciente.component.scss',
  providers: [MessageService, ConfirmationService],
})
export default class CrearPacienteComponent implements OnInit {
  private messageService = inject(MessageService);
  private confirmationService = inject(ConfirmationService);
  private _formErrorService = inject(FormErroresMsg);
  public isLoading = signal<boolean>(false);
  public isEditar = signal<boolean>(false);
  public lista: receiveConfirmacion<string>[] = [];
  public pacienteStore = inject(PacienteStore);
  public visible = signal<boolean>(false);
  public epsStore = inject(EpsStore);
  formPaciente = new FormPaciente();
  formAfiliacion = new FormAfiliation();
  fechasValidacion = inject(VerificacionFechasLimiteService);

  bloodTypes = tiposSangre;
  maritalStatuses = opcionesEstadoCivil;
  documentTypes = tiposDocumento;
  genres = opcionesSexo;
  epsList = signal<EPS[]>([]);
  max = this.fechasValidacion.VerificacionMayor18Edad();
  min = this.fechasValidacion.VerificacionMenor80Edad();
  ngOnInit(): void {
    this.cargarEps();
  }
  async cargarEps() {
    try {
      const data = await this.epsStore.getAllEps();
      if (!data) throw Error;
      console.log(data);
      this.epsList.set(data.data.page);
    } catch (error) {
      throw error;
    }
  }
  accionARealizar() {
    if (this.isEditar()) {
      this.confirmarEdicion();
    } else {
      this.validarDatos();
    }
  }
  async guardarDatos() {
    try {
      this.isLoading.set(true);
      console.log(
        'data enviar: ',
        this.formPaciente.getModel(),
        this.formAfiliacion.getModel()
      );
      const data = await this.pacienteStore.createPaciente({
        patient: this.formPaciente.getModel(),
        affilliation: this.formAfiliacion.getModel(),
      });
      if (!data) throw Error;

      this.agregarALista(data.data);

      this.confirmationService.confirm({
        key: 'confirm-resumen',
        header: 'Paciente creado exitosamente',
        message: 'Resumen de datos del Paciente:',
        icon: 'pi pi-check-circle text-green-500 text-2xl',
        acceptButtonProps: {
          label: 'Aceptar',
        },
      });

      this.messageService.add({
        severity: 'success',
        summary: 'Éxito',
        detail: 'El Paciente fue creado correctamente',
        life: 3000,
      });

      this.formPaciente.reset();
    } catch (error: any) {
      this.messageService.add({
        severity: 'error',
        summary: 'Error',
        detail: error.error?.message || 'Error al crear Paciente',
        life: 3000,
      });
    } finally {
      this.isLoading.set(false);
    }
  }
  confirmarEdicion() {
    this.confirmationService.confirm({
      message: 'Estas seguro de editar este medico?',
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
        this.visible.set(true);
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

  confirmarDatos() {
    console.log('confirmar');
    this.confirmationService.confirm({
      message: 'Estas seguro de crear este Paciente?',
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
        this.guardarDatos();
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
  validarDatos() {
    if (this.formPaciente.valid && this.formAfiliacion.valid) {
      this.confirmarDatos();
    } else {
      this._formErrorService.getErroresForm(this.formPaciente);
      this.messageService.add({
        severity: 'error',
        summary: 'error',
        detail: `${this._formErrorService.getErroresForm(this.formPaciente)}`,
        life: 3000,
      });
      this._formErrorService.getErroresForm(this.formAfiliacion);
      this.messageService.add({
        severity: 'error',
        summary: 'error',
        detail: `${this._formErrorService.getErroresForm(this.formAfiliacion)}`,
        life: 3000,
      });
    }
  }

  onSubmit() {
    if (this.formPaciente.valid) {
      console.log(this.formPaciente.value);
    } else {
      this.formPaciente.markAllAsTouched();
    }
  }
  agregarALista(paciente: DTOReceivePatient) {
    this.lista = [
      { name: 'nombre', value: paciente.name },
      { name: 'apellido', value: paciente.lastName },
      { name: 'Tipo Dcomuento', value: paciente.documentType },
      { name: 'genre', value: paciente.genre },
      {
        name: 'documentNumber',
        value: paciente.documentNumber.toString(),
      },
      { name: 'Lugar de nacimiento', value: paciente.birthPlace },
      {
        name: 'Fecha de nacimiento',
        value: paciente.dateOfBirth.toString(),
      },
      {
        name: 'Tipo de sangre',
        value: paciente.bloodType,
      },
      {
        name: 'Numero de telefono',
        value: paciente.phoneNumber.toString(),
      },
      { name: 'Profession', value: paciente.profession },

      { name: 'Estado civil', value: paciente.maritalStatus },
    ];
  }
}
