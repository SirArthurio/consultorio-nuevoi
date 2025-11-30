import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Button } from 'primeng/button';
import { CalendarModule } from 'primeng/calendar';
import { Dialog } from 'primeng/dialog';
import { DropdownModule } from 'primeng/dropdown';
import { PacienteStore } from '../../store/paciente.store';
import { ConfirmationService, MessageService } from 'primeng/api';
import { ConfirmDialog } from 'primeng/confirmdialog';
import { Toast } from 'primeng/toast';
import { EPS } from '@core/shared/types';
import { EpsStore } from '../../store/eps.store';
import { ProgressSpinner } from 'primeng/progressspinner';

@Component({
  selector: 'app-edit-patient',
  imports: [
    ReactiveFormsModule,
    CommonModule,
    Button,
    Dialog,
    CalendarModule,
    DropdownModule,
    ConfirmDialog,
    Toast,
    ProgressSpinner,
  ],
  templateUrl: './edit-patient.component.html',
  styleUrl: './edit-patient.component.css',
  providers: [MessageService, ConfirmationService],
})
export class EditPatientComponent implements OnInit {
  visible = false;
  formularioPatientEdit!: FormGroup;
  fechaAntesDeHoy = new Date();
  public epsList = signal<EPS[]>([]);
  public isLoading = signal<boolean>(false);
  public pacienteStore = inject(PacienteStore);
  private messageService = inject(MessageService);
  public epsStore = inject(EpsStore);
  constructor(private fb: FormBuilder) {
    this.formularioPatientEdit = this.fb.group(
      {
        endDateLastAffilliation: [null, Validators.required],
        startDateNewAffilliation: [null, Validators.required],
        epsId: [null, Validators.required],
      },
      {
        validators: this.validarFechas,
      }
    );
  }
  ngOnInit(): void {
    this.obtenerEps();
  }
  async obtenerEps() {
    try {
      const data = await this.epsStore.getAllEps();
      this.epsList.set(data.data.page);
    } catch (error) {
      throw error;
    }
  }
  async editarDatos() {
    try {
      this.isLoading.set(true);
      const data = await this.pacienteStore.editAfiliacionPaciente(
        this.pacienteStore.paciente()?.id!,
        this.formularioPatientEdit.value
      );
      if (!data) throw Error;

      this.messageService.add({
        severity: 'success',
        summary: 'Éxito',
        detail: 'El Paciente fue editado correctamente',
        life: 3000,
      });
    } catch (error: any) {
      this.messageService.add({
        severity: 'error',
        summary: 'Error',
        detail: error.error?.message || 'Error al editar Paciente',
        life: 3000,
      });
    } finally {
      this.isLoading.set(false);
    }
  }

  validarFechas(group: FormGroup) {
    const end = group.get('endDateLastAffilliation')?.value;
    const start = group.get('startDateNewAffilliation')?.value;
    if (end && start && start <= end) {
      return { fechaInvalida: true };
    }
    return null;
  }

  cancelar() {
    this.visible = false;
  }

  verificar() {
    if (this.formularioPatientEdit.valid) {
      console.log(this.formularioPatientEdit.value);
      this.visible = false;
    }
  }
}
