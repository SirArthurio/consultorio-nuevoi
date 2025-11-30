import { CommonModule } from '@angular/common';
import {
  Component,
  effect,
  inject,
  OnDestroy,
  OnInit,
  signal,
} from '@angular/core';
import { FormMedico } from './form-medico';
import { ReactiveFormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { Calendar } from 'primeng/calendar';
import { DropdownModule } from 'primeng/dropdown';
import { SelectModule } from 'primeng/select';
import { MultiSelectModule } from 'primeng/multiselect';
import { ButtonModule } from 'primeng/button';
import { FormErroresMsg } from '@core/shared/service/form-errors.service';
import { ToastModule } from 'primeng/toast';
import { ConfirmationService, MessageService } from 'primeng/api';
import { ConfirmDialog } from 'primeng/confirmdialog';
import { medicoStore } from 'src/app/features/medico/store/medico.store';
import { opcionesSexo, tiposDocumento } from '@core/shared/constants';
import { DTODoctor, receiveConfirmacion, specialty } from '@core/shared/types';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { ResumenDatosComponent } from '../../../shared/components/resumen-datos/resumen-datos.component';
import { ConfirmPopupModule } from 'primeng/confirmpopup';
import { ActivatedRoute } from '@angular/router';
import { DtoDoctorToDoctorPayload } from 'src/app/features/medico/factory/medico-resp-to-dto-medico.factory';
import { logo } from '@assets/image/shared';
import { ValidationClassDirective } from '@core/directives/app-validation-class.directive';
import { VerificacionFechasLimiteService } from '@core/shared/service/VerficacionFechasLimites.service';
import { CreacionComponent } from '@core/shared/components/creacion/creacion.component';
import { SoloNumerosDirective } from '@core/directives/solo-numeros.directive';

@Component({
  selector: 'app-crear-medico',
  imports: [
    CommonModule,
    InputTextModule,
    PasswordModule,
    SelectModule,
    DropdownModule,
    Calendar,
    ReactiveFormsModule,
    MultiSelectModule,
    ButtonModule,
    ToastModule,
    ProgressSpinnerModule,
    ConfirmPopupModule,
    ValidationClassDirective,
    CreacionComponent,
    ConfirmDialog,
    SoloNumerosDirective,
    ResumenDatosComponent,
  ],
  templateUrl: './crear-medico.component.html',
  styleUrl: './crear-medico.component.scss',
  providers: [MessageService, ConfirmationService],
})
export default class CrearMedicoComponent implements OnInit, OnDestroy {
  private messageService = inject(MessageService);
  public edadadService = inject(VerificacionFechasLimiteService);

  private _activeRouter = inject(ActivatedRoute);
  form = new FormMedico();
  private _formErrorService = inject(FormErroresMsg);
  private confirmationService = inject(ConfirmationService);
  private medicoStore = inject(medicoStore);
  public isLoading = signal<boolean>(false);
  public documentTypes = tiposDocumento;
  public lista: receiveConfirmacion<string>[] = [];
  public isEditar = signal<boolean>(false);
  public genders = opcionesSexo;
  public specialties = signal<specialty[]>([]);
  logoCreate = logo;
  minDate!: Date;
  maxDate!: Date;
  constructor() {
    effect(() => {
      const medico = this.medicoStore.medico();
      if (medico) {
        this.isEditar.set(true);
        this.desactivarFuncionesFormulario();
        const transformado = DtoDoctorToDoctorPayload(medico);
        this.form.patchValue(transformado);
        console.log('medico transfomrado: ', transformado);
        console.log('formulario transfomrado: ', this.form.value);
      }
    });
  }

  ngOnInit(): void {
    this.maxDate = this.edadadService.VerificacionMayor18Edad();
    this.minDate = this.edadadService.VerificacionMenor80Edad();
    this.form.dateOfBirth.reset();
    this.obtenerParam();
    this.obtenerEspecilidades();
  }
  desactivarFuncionesFormulario() {
    this.form.disable();
    this.form.specialtiesId.enable();
  }

  ngOnDestroy(): void {
    this.form.reset();
    this.medicoStore.resetMedico();
  }

  private obtenerParam() {
    const id = this._activeRouter.snapshot.queryParamMap.get('id');
    if (id) {
      this.obtenerMedico(parseInt(id));
    }
  }
  private async obtenerMedico(id: number) {
    try {
      const data = await this.medicoStore.getMedico(id);
      if (data) {
        this.medicoStore.setMedico(data.data);
      }
    } catch (error) {
      throw error;
    }
  }
  async obtenerEspecilidades() {
    const data = await this.medicoStore.getEspecialidad();
    if (data) {
      this.specialties.set(data.data);
    }
  }

  validarDatos() {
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
  async editarDatos() {
    try {
      this.isLoading.set(true);
      const data = await this.medicoStore.editMedico(
        this.form.editMedico(),
        this.medicoStore.medico()?.id!
      );
      if (!data) throw Error;

      this.messageService.add({
        severity: 'success',
        summary: 'Éxito',
        detail: 'El médico fue editado correctamente',
        life: 3000,
      });

      this.form.reset();
    } catch (error: any) {
      this.messageService.add({
        severity: 'error',
        summary: 'Error',
        detail: error.error?.message || 'Error al editar médico',
        life: 3000,
      });
    } finally {
      this.isLoading.set(false);
    }
  }
  async guardarDatos() {
    try {
      this.isLoading.set(true);
      const data = await this.medicoStore.createMedico(this.form.getModel());
      if (!data) throw Error;

      this.agregarALista(data.data);

      this.confirmationService.confirm({
        key: 'confirm-resumen',
        header: 'Médico creado exitosamente',
        message: 'Resumen de datos del médico:',
        icon: 'pi pi-check-circle text-green-500 text-2xl',
        acceptButtonProps: {
          label: 'Aceptar',
        },
      });

      this.messageService.add({
        severity: 'success',
        summary: 'Éxito',
        detail: 'El médico fue creado correctamente',
        life: 3000,
      });

      this.form.reset();
    } catch (error: any) {
      this.messageService.add({
        severity: 'error',
        summary: 'Error',
        detail: error.error?.message || 'Error al crear médico',
        life: 3000,
      });
    } finally {
      this.isLoading.set(false);
    }
  }
  accionARealizar() {
    if (this.isEditar()) {
      this.confirmarEdicion();
    } else {
      this.validarDatos();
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
        this.editarDatos();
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
      message: 'Estas seguro de crear este medico?',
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
  agregarALista(doctor: DTODoctor) {
    this.lista = [
      { name: 'nombre', value: doctor.name },
      { name: 'apellido', value: doctor.lastName },
      { name: 'Tipo Dcomuento', value: doctor.documentType },
      { name: 'genre', value: doctor.genre },
      { name: 'documentNumber', value: doctor.documentNumber.toString() },
      { name: 'birthPlace', value: doctor.birthPlace },
      { name: 'dateOfBirth', value: doctor.dateOfBirth },
      {
        name: 'specialtiesId',
        value: doctor.doctorData.specialties.map((e) => e.name).toString(),
      },
      { name: 'rethusNumber', value: doctor.doctorData.rethusNumber },
    ];
  }
}
