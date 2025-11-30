import {
  Component,
  inject,
  signal,
  computed,
  effect,
  output,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MessageService, ConfirmationService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { ToastModule } from 'primeng/toast';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { DTOReceivePatient } from '@core/shared/types/User/Patient/DTOReceivePatient';
import { PacienteStore } from 'src/app/features/shared/store/paciente.store';
import { MedicalHistoryStore } from '../../../examenes/store/medicalHistoryStore.store';
import { EvolutionOrderStore } from '../../../evolutionOrder/store/evolutionOrder.Store';
import { SoloNumerosDirective } from '@core/directives/solo-numeros.directive';

@Component({
  selector: 'app-verificacion-existe-pasciente',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ButtonModule,
    InputTextModule,
    ToastModule,
    ConfirmDialogModule,
    ProgressSpinnerModule,
    SoloNumerosDirective,
  ],
  providers: [MessageService, ConfirmationService],
  templateUrl: './verificacion-existe-pasciente.component.html',
  styleUrl: './verificacion-existe-pasciente.component.scss',
})
export class VerificacionExistePacienteComponent {
  // Injects
  private pacienteStore = inject(PacienteStore);
  private router = inject(Router);
  private messageService = inject(MessageService);
  private confirmationService = inject(ConfirmationService);
  private evolutionStore = inject(EvolutionOrderStore);
  private medicalHistoryStore = inject(MedicalHistoryStore);

  // Signals
  loading = signal(false);
  cedula = signal('');
  existePatient = signal(false);
  existeHistoria = signal(false);
  usuario = signal<DTOReceivePatient | null>(null);
  isCreatingHistory = signal(false);

  //output
  visible = output();
  // Computed
  canVerify = computed(
    () => this.cedula().trim().length > 0 && !this.loading()
  );

  constructor() {}

  verificar(): void {
    if (!this.cedula().trim()) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Advertencia',
        detail: 'Por favor ingrese una cédula',
        life: 3000,
      });
      return;
    }

    this.cargarPaciente();
  }

  crearHistorialConfirmacion(paciente: DTOReceivePatient): void {
    if (this.isCreatingHistory()) return;

    if (!paciente) {
      this.messageService.add({
        severity: 'error',
        summary: 'Error',
        detail: 'La información del paciente no es válida.',
        life: 5000,
      });
      this.isCreatingHistory.set(false);
      return;
    }

    this.isCreatingHistory.set(true);

    this.confirmationService.confirm({
      message: `Está a punto de crear un nuevo historial médico para el paciente ${paciente.name}. Esta acción permitirá registrar y dar seguimiento a su información clínica. ¿Desea continuar?`,
      header: 'Confirmar creación de historial médico',
      icon: 'pi pi-question-circle',
      acceptLabel: 'Sí, crear historial',
      rejectLabel: 'No, cancelar',
      accept: () => {
        this.crearHistorial(paciente);
      },
      reject: () => {
        this.loading.set(false);
        this.existePatient.set(false);
        this.pacienteStore.resetPaciente();
        this.isCreatingHistory.set(false);
      },
    });
  }

  async crearHistorial(paciente: DTOReceivePatient) {
    try {
      this.loading.set(true);

      this.messageService.add({
        severity: 'info',
        summary: 'Creando historial médico...',
        detail: `Creando historial médico para el paciente ${paciente.name}...`,
        life: 3000,
      });

      const data = await this.medicalHistoryStore.createMedicalHistory(
        paciente.id!
      );
      if (!data) throw Error('Ocurrio un error creando la historia :c');
      this.messageService.add({
        severity: 'success',
        summary: 'Historial médico creado',
        detail: `El historial médico para el paciente ${paciente.name} ha sido creado exitosamente.`,
        life: 5000,
      });

      setTimeout(() => {
        this.verificarExistenciaHistoria(paciente);
      }, 1000);

      this.messageService.add({
        severity: 'error',
        summary: 'Error al crear historial médico',
        detail: `No se pudo crear el historial médico para el paciente ${paciente.name}.`,
        life: 5000,
      });
      this.loading.set(false);
      this.isCreatingHistory.set(false);
    } catch (error) {
    } finally {
      this.pacienteStore.resetPaciente();
      this.isCreatingHistory.set(false);
    }
  }

  async cargarPaciente() {
    try {
      this.loading.set(true);

      const data = await this.pacienteStore.getPaciente(this.cedula());
      if (!data) throw Error;
      this.existePatient.set(true);
      this.pacienteStore.setPaciente(data.data);
      this.verificarExistenciaHistoria(data.data);
    } catch (error) {
      this.confirmationService.confirm({
        message:
          'No se encontró un paciente con la cédula ingresada. ¿Desea crear un paciente?',
        header: 'Paciente no encontrado',
        icon: 'pi pi-exclamation-triangle',
        acceptLabel: 'Sí',
        rejectLabel: 'No',
        accept: () => {
          this.navegar();
        },
      });
      throw error;
    } finally {
      this.loading.set(false);
    }
  }

  async verificarExistenciaHistoria(paciente: DTOReceivePatient) {
    try {
      this.loading.set(true);

      const data = await this.medicalHistoryStore.getMedicalhistoryWithDocument(
        paciente.documentNumber
      );

      if (!data) return false;

      this.evolutionOrder(paciente.documentNumber);
      this.usuario.set(paciente);

      console.log('data 2', data);

      if (data.data.minimalEvolutionRecords?.length > 0) {
        this.medicalHistoryStore.setExistenEvolution();
      }

      this.pacienteStore.setPaciente(paciente);
      return true;
    } catch (error) {
      throw error;
    } finally {
      this.loading.set(false);
    }
  }

  async evolutionOrder(id: string) {
    try {
      const data = await this.evolutionStore.getEvolutionOrderByDocumentPatient(
        id
      );
      if (data.data.page) {
        console.log('se seteo: ', data);
        this.evolutionStore.setEvolution(data.data.page[0]);
      }
      this.navegar();
    } catch (error) {
      throw error;
    }
  }

  navegar(): void {
    const route = this.existePatient()
      ? '/medico/examenes/examen-perinatologia'
      : '/paciente';
    this.router.navigate([route]);
  }
  cancelar() {
    this.visible.emit();
  }
}
