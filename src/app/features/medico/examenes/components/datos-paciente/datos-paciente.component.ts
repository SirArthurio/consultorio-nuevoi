import {
  Component,
  effect,
  inject,
  signal,
  output,
  OnInit,
  input,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { CardModule } from 'primeng/card';
import { FormPaciente } from 'src/app/features/shared/page/crear-paciente/form-paciente';
import { FormAfiliation } from 'src/app/features/shared/page/crear-paciente/form-afiliation';
import { PacienteStore } from 'src/app/features/shared/store/paciente.store';
import { pacientDataToFormPaciente } from './service/pacientDataToFormPaciente';
import { InputText } from 'primeng/inputtext';
import { Button } from 'primeng/button';
import { Tag } from 'primeng/tag';
import { InputIconModule } from 'primeng/inputicon';
import { IconFieldModule } from 'primeng/iconfield';
import { DatePickerModule } from 'primeng/datepicker';

@Component({
  selector: 'datos-paciente',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    CardModule,
    InputText,
    Button,
    Tag,
    DatePickerModule,
    InputIconModule,
    IconFieldModule,
  ],
  templateUrl: './datos-paciente.component.html',
  styleUrl: './datos-paciente.component.css',
})
export class DatosPacienteComponent implements OnInit {
  private _pacienteStore = inject(PacienteStore);

  pacienteData = signal<any | null>(null);
  eps = new FormControl('');

  formularioPatient = new FormPaciente();
  formularioPatientData = new FormAfiliation();

  maxDate = signal(new Date());
  constructor() {
    effect(() => {
      const data = this._pacienteStore.paciente();
      if (data) {
        this.setDatosFormulario(data);
      }
    });
  }
  ngOnInit(): void {}

  setDatosFormulario(data: any): void {
    this.pacienteData.set(data);

    this.formularioPatient.patchValue(
      pacientDataToFormPaciente.convertPacientDataToFormPaciente(data)
    );
    this.formularioPatient.disable();
    this.eps.setValue(data.patientData?.eps?.name ?? '');
  }
}
