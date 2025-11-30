import { CommonModule } from '@angular/common';
import {
  Component,
  effect,
  inject,
  input,
  Input,
  output,
  signal,
  ViewChild,
} from '@angular/core';
import {
  ReactiveFormsModule,
  FormGroup,
  FormBuilder,
  FormArray,
  FormsModule,
} from '@angular/forms';
import { AutoCompleteModule, AutoComplete } from 'primeng/autocomplete';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { InputTextModule } from 'primeng/inputtext';
import { Diagnostico, DiagnosticoItem, SignosVitales } from '../../model';
import { TextareaModule } from 'primeng/textarea';
import { FormDiagnostico } from './form-diagnostico';
import { ErroesformService } from '@core/shared/service/ErroresForm/erroesform.service';
import { DTOEvolutionRecordReceive } from '@core/shared/types';
import { EvolutionOrderStore } from 'src/app/features/medico/evolutionOrder/store/evolutionOrder.Store';
import { PerinatologiaApiMapper } from '../../factory/factoy-perinatologia';
import { DiagnosisReaderService } from '../../service/DiagnosisReader.service';
import { HaCambiadoComponent } from '../../../../components/ha-cambiado/ha-cambiado.component';

@Component({
  selector: 'app-diagnostico',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    AutoCompleteModule,
    InputTextModule,
    TextareaModule,
    ButtonModule,
    CardModule,
    FormsModule,
    HaCambiadoComponent,
  ],
  templateUrl: './diagnostico.component.html',
  styleUrl: './diagnostico.component.scss',
})
export class DiagnosticoComponent {
  form = new FormDiagnostico();

  @ViewChild('diagnosisAutoComplete') diagnosisAutoComplete!: AutoComplete;

  allDiagnoses = signal<any[]>([]);
  filteredDiagnoses = signal<DiagnosticoItem[]>([]);
  selectedDiagnosis: any = null;

  private _diagnosisService = inject(DiagnosisReaderService);
  private _evolutionOrderStore = inject(EvolutionOrderStore);
  private _erroresForm = inject(ErroesformService);

  public esRequerido = input<boolean>();
  public enviarData = output<SignosVitales>();

  constructor(private fb: FormBuilder) {
    effect(() => {
      const data = this._evolutionOrderStore.evolution();
      if (data) {
      }
    });

    effect(() => {
      const requerido = this.esRequerido();
      if (requerido) {
        this.enviarDatos();
      }
    });

    effect(() => {
      const evolucion = this._evolutionOrderStore.evolution();
      if (evolucion) {
        this.setDatosFormulario(evolucion);
      }
    });
  }

  public enviarDatos() {
    if (this.form.valid) {
      this.enviarData.emit(this.form.value);
    }
    this._erroresForm.mostrarErroresFormulario(this.form);
  }
  setDatosFormulario(data: DTOEvolutionRecordReceive): void {
    console.log('llego este evo: ', data);
    const datos = PerinatologiaApiMapper.fromApi(data);

    this.icdCodesArray.clear();

    datos.diagnostico.icdCodes.forEach((e) => {
      console.log('diagnostico que llega', e);

      const diagnosisGroup = this.fb.group({
        code: [e.code],
        description: [e.description],
      });

      this.icdCodesArray.push(diagnosisGroup);
    });

    if (datos.diagnostico.observation) {
      this.form.patchValue({ observation: datos.diagnostico.observation });
    }
  }

  ngOnInit(): void {}

  get icdCodesArray(): FormArray {
    return this.form.get('icdCodes') as FormArray;
  }

  async searchDiagnosis(event: any) {
    try {
      const query = event.query?.toLowerCase() || '';
      if (query.length < 3) {
        this.filteredDiagnoses.set([]);
        return;
      }

      const results = await this._diagnosisService.loadDiagnosticos(query);
      if (!results) {
        this.filteredDiagnoses.set([]);
        return;
      }

      console.log('results', results);
      this.filteredDiagnoses.set(results);
    } catch (error) {
      this.filteredDiagnoses.set([]);
    }
  }

  onDiagnosisSelected(event: any): void {
    console.log('Diagnóstico seleccionado:', event);

    const selected = event.value || event;

    if (selected && selected.code && selected.description) {
      const diagnosisGroup = this.fb.group({
        code: [selected.code],
        description: [selected.description],
      });

      this.icdCodesArray.push(diagnosisGroup);

      console.log('FormArray después de agregar:', this.icdCodesArray.value);

      this.selectedDiagnosis = null;

      setTimeout(() => {
        if (this.diagnosisAutoComplete) {
          this.diagnosisAutoComplete.writeValue(null);
        }
      }, 0);
    }
  }

  removeDiagnosis(index: number): void {
    this.icdCodesArray.removeAt(index);
  }

  getModel(): Diagnostico {
    return this.form.getModel();
  }
}
