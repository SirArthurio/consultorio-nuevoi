import {
  Component,
  inject,
  signal,
  computed,
  effect,
  Output,
  EventEmitter,
  OnDestroy,
  input,
  output,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MessageService, ConfirmationService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { InputNumberModule } from 'primeng/inputnumber';
import { CheckboxModule } from 'primeng/checkbox';
import { DropdownModule } from 'primeng/dropdown';
import { AutoCompleteModule } from 'primeng/autocomplete';
import { CardModule } from 'primeng/card';
import { ToastModule } from 'primeng/toast';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { TextareaModule } from 'primeng/textarea';
import { HaCambiadoComponent } from '../../components/ha-cambiado/ha-cambiado.component';
import { DatosPacienteComponent } from '../../components/datos-paciente/datos-paciente.component';
import { ChangeService } from '../../components/ha-cambiado/service/change.service';
import { ErroesformService } from '@core/shared/service/ErroresForm/erroesform.service';
import { AuthStore } from 'src/app/features/auth/store/auth.store';
import { PacienteStore } from 'src/app/features/shared/store/paciente.store';
import { GeneralConditionService } from './service/general-condition.service';
import { IMCService } from './service/imc.service';
import { UnionEvolutionMedicalService } from '../../service/union-evolution-medical.service';
import {
  DTOReceivePatient,
  DTOEvolutionRecordReceive,
  GeneralCondition,
} from '@core/shared/types';
import { AntecedentesComponent } from './components/antecedentes/antecedentes.component';
import { EvolutionOrderStore } from '../../../evolutionOrder/store/evolutionOrder.Store';
import { Antecedentes, SignosVitales } from './model';
import { SignosVitalesComponent } from './components/signos-vitales/signos-vitales.component';
import { EvaluacionesComponent } from './components/evaluaciones/evaluaciones.component';
import { DiagnosticoComponent } from './components/diagnostico/diagnostico.component';
import { FormularioPerinatologia } from './formulario-perinatologia';
import { Select } from 'primeng/select';
@Component({
  selector: 'app-formulario-perinatologia',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ButtonModule,
    InputTextModule,
    TextareaModule,
    InputNumberModule,
    CheckboxModule,
    DropdownModule,
    AutoCompleteModule,
    CardModule,
    ToastModule,
    ConfirmDialogModule,
    ProgressSpinnerModule,
    HaCambiadoComponent,
    DatosPacienteComponent,
    AntecedentesComponent,
    SignosVitalesComponent,
    EvaluacionesComponent,
    DiagnosticoComponent,
    InputNumberModule,
    Select,
  ],
  providers: [MessageService, ConfirmationService],
  templateUrl: './formulario-perinatologia.component.html',
  styleUrl: './formulario-perinatologia.component.scss',
})
export class ExamenPerinatologiaComponent {
  public form = new FormularioPerinatologia();
  // Services
  private pacienteStore = inject(PacienteStore);
  private generalConditionService = inject(GeneralConditionService);
  private imcService = inject(IMCService);
  private unionService = inject(UnionEvolutionMedicalService);
  private formValidation = inject(ErroesformService);
  private messageService = inject(MessageService);
  private confirmationService = inject(ConfirmationService);

  // Stores
  private evolutionStore = inject(EvolutionOrderStore);
  private authStore = inject(AuthStore);

  // Signals

  isLoading = signal(false);
  idDoctor = signal<number | null>(null);
  datosPaciente = signal<DTOReceivePatient | null>(null);
  datosPerinatologia = signal<DTOEvolutionRecordReceive | null>(null);
  valoresOriginales = signal<DTOEvolutionRecordReceive | null>(null);
  generalCondition = signal<GeneralCondition[]>([]);
  diagnosticoInicializado = signal(false);
  public antecedentes = signal<Antecedentes | null>(null);
  public signosVitales = signal<SignosVitales | null>(null);
  //inputs
  public solicitarDatos = input<boolean>(false);
  //outputs
  public datosAverificar = output<any>();

  constructor() {
    this.ObtenerGeneralCondition();
    effect(() => {
      const solicitado = this.solicitarDatos();
      if (solicitado) {
        setTimeout(() => {
          this.datosAverificar.emit(this.antecedentes());
        }, 5);
      }
    });
  }
  datosAntecedentes(antecedentes: Antecedentes) {
    this.antecedentes.set(antecedentes);
  }
  datosSignosVitales(signosVitales: SignosVitales) {
    this.signosVitales.set(signosVitales);
  }
  ObtenerGeneralCondition() {
    this.generalConditionService.GetAllGenearlCondition().subscribe({
      next: (response) => {
        this.generalCondition.set(response);
      },
    });
  }

  enviarDatos() {
    const antecedentes = this.antecedentes();
    const signosVitales = this.signosVitales();
  }

  // constructor() {
  //   this.historiaForm = this.createFormEvolutionRecord();

  //   // Effect para cambios en esNuevo
  //   effect(
  //     () => {
  //       const esNuevo = this.evolutionStore.esNuevo();
  //       if (!esNuevo) {
  //         this.formValueChangesSub?.unsubscribe();
  //         this.historiaForm.disable();
  //       } else {
  //         this.historiaForm.enable();
  //         this.formularioLocalStorage();
  //       }
  //     },
  //     { allowSignalWrites: true }
  //   );

  //   effect(
  //     () => {
  //       this.preguntar();
  //       this.obtenerAlturaYPesoYCalcular();
  //       this.obtenerGeneralCondition();
  //       this.subscripcionIDAuhtYSetIDAUTH();
  //       this.subscripcionYSetPaciente();
  //       this.subscripcionEvolutionYSetFormulario();
  //     },
  //     { allowSignalWrites: true }
  //   );
  // }

  // ngOnDestroy(): void {
  //   this.evolutionStore.resetEvolutionOrder();
  //   this.historiaForm.reset();
  // }

  // isFieldInvalid(campo: string): boolean {
  //   return this.formValidation.isInvalid(campo, this.historiaForm);
  // }

  // formularioLocalStorage(): void {
  //   const pacienteId = this.pacienteId();

  //   if (!pacienteId) {
  //     console.warn(
  //       'No hay ID de paciente, no se puede cargar o guardar borrador',
  //       pacienteId
  //     );
  //     return;
  //   }

  //   const isNuevo = this.isNuevo();
  //   const evolutionTemp = this.evolutionTemp();

  //   if (isNuevo && evolutionTemp) {
  //     this.datosPerinatologia.set(evolutionTemp);

  //     const valoresOriginales = this.valoresOriginales();
  //     if (!valoresOriginales || Object.keys(valoresOriginales).length === 0) {
  //       const valores = structuredClone(evolutionTemp);
  //       this.valoresOriginales.set(valores);
  //       this.evolutionStore.setValoresOriginales(valores);
  //     }

  //     this.historiaForm.patchValue(evolutionTemp, { emitEvent: false });

  //     if (!this.diagnosticoInicializado()) {
  //       this.setDiagnosticoFormulario();
  //       this.diagnosticoInicializado.set(true);
  //     }
  //   }

  //   this.formValueChangesSub?.unsubscribe();
  //   if (isNuevo) {
  //     this.formValueChangesSub = this.historiaForm.valueChanges
  //       .pipe(debounceTime(300))
  //       .subscribe((val) => {
  //         this.evolutionStore.updateHistoria(val);
  //       });
  //   }
  // }

  // preguntar(): void {
  //   const evolutionTemp = this.evolutionTemp();
  //   const existenEvolutionOrders = this.existenEvolutionOrders();

  //   if (evolutionTemp == null && !existenEvolutionOrders) {
  //     this.confirmationService.confirm({
  //       message:
  //         'Este paciente no cuenta con Historial de evolución. ¿Desea crear una?',
  //       header: 'No hay Evolution order',
  //       icon: 'pi pi-question-circle',
  //       acceptLabel: 'Sí, crear una',
  //       rejectLabel: 'No',
  //       accept: () => {
  //         this.CrearEvoNuevo.emit();
  //       },
  //     });
  //   }
  // }

  // async onSubmit(): Promise<void> {
  //   const generalConditionId = this.historiaForm.get(
  //     'generalCondition.id'
  //   )?.value;
  //   if (generalConditionId != null) {
  //     this.historiaForm.get('generalConditionId')?.setValue(generalConditionId);
  //   }

  //   const icdCodesArray = this.icdCodesArray;
  //   let hasInvalidCodes = false;

  //   icdCodesArray.controls.forEach((group: AbstractControl) => {
  //     if (group.invalid) {
  //       hasInvalidCodes = true;
  //       (group as FormGroup).markAllAsTouched();
  //     }
  //   });

  //   if (this.historiaForm.invalid || hasInvalidCodes) {
  //     console.error('Formulario con errores:', this.obtenerErroresFormulario());
  //     this.messageService.add({
  //       severity: 'error',
  //       summary: 'Error de validación',
  //       detail: 'Por favor complete todos los campos requeridos correctamente',
  //       life: 5000,
  //     });
  //     return;
  //   }

  //   this.isLoading.set(true);
  //   try {
  //     const formValue = this.historiaForm.value;

  //     const formData = {
  //       ...formValue,
  //       diagnosis: {
  //         ...formValue.diagnosis,
  //         icdCodes: formValue.diagnosis.icdCodes.map((icd: any) => ({
  //           code: icd.code,
  //         })),
  //       },
  //     };

  //     delete formData.diagnosis.icd;
  //     delete formData.generalCondition;
  //     delete formData.evolutionRecordNumber;

  //     const datosFormateados = this.normalizarCamposBooleanos(formData);

  //     await this.guardarEvolucion(datosFormateados);
  //   } catch (error: any) {
  //     console.error('Error al guardar:', error);
  //     this.messageService.add({
  //       severity: 'error',
  //       summary: 'Error',
  //       detail: `Error al guardar la historia: ${error.message || error}`,
  //       life: 5000,
  //     });
  //   } finally {
  //     this.isLoading.set(false);
  //   }
  // }

  // // private guardarEvolucion(formData: any): void {
  // //   const pacienteId = this.pacienteId();
  // //   if (!pacienteId) return;

  // //   this.unionService.crearEvolutionOrder(formData, pacienteId).subscribe({
  // //     next: (data) => {
  // //       this.evolutionStore.deleteEvolution();
  // //       this.evolutionStore.setExistenEvolutions(true);
  // //       this.setLastEvolution();
  // //       this.isCreated.emit();

  // //       const datosPaciente = this.datosPaciente();
  // //       if (datosPaciente) {
  // //         this.historiaService
  // //           .getHistoria(datosPaciente.documentNumber)
  // //           .subscribe({
  // //             next: (data) => this.historiaService.setResponseHistoria(data),
  // //             error: (error) => {
  // //               this.messageService.add({
  // //                 severity: 'error',
  // //                 summary: 'Error',
  // //                 detail: `Error: ${error.error.message}`,
  // //                 life: 5000,
  // //               });
  // //             },
  // //           });
  // //       }

  // //       this.messageService.add({
  // //         severity: 'success',
  // //         summary: 'Éxito',
  // //         detail: 'Historia guardada exitosamente',
  // //         life: 3000,
  // //       });
  // //     },
  // //     error: (error) => {
  // //       this.messageService.add({
  // //         severity: 'error',
  // //         summary: 'Error',
  // //         detail: `Error: ${error.error.message}`,
  // //         life: 5000,
  // //       });
  // //     },
  // //   });
  // // }
}
