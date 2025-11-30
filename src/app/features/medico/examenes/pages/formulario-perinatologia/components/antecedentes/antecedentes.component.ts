import { Component, effect, inject, input, output } from '@angular/core';
import { Checkbox, CheckboxModule } from 'primeng/checkbox';
import { FormAntecedentes } from './form-antecedentes';
import { ReactiveFormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { HaCambiadoComponent } from '../../../../components/ha-cambiado/ha-cambiado.component';
import { ErroesformService } from '@core/shared/service/ErroresForm/erroesform.service';
import { TagModule } from 'primeng/tag';
import { pacientDataToFormPaciente } from '../../../../components/datos-paciente/service/pacientDataToFormPaciente';
import { PerinatologiaApiMapper } from '../../factory/factoy-perinatologia';
import { DTOEvolutionRecordReceive } from '@core/shared/types';
import { EvolutionOrderStore } from 'src/app/features/medico/evolutionOrder/store/evolutionOrder.Store';
import { InputNumberModule } from 'primeng/inputnumber';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { Antecedentes } from '../../model';
import { AutoResizeDirective } from '@core/directives/auto-resize.directive';
import { TextareaModule } from 'primeng/textarea';

@Component({
  selector: 'app-antecedentes',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    InputTextModule,
    InputNumberModule,
    CheckboxModule,
    ButtonModule,
    TagModule,
    HaCambiadoComponent,
    Checkbox,
    AutoResizeDirective,
    TextareaModule,
  ],
  templateUrl: './antecedentes.component.html',
  styleUrl: './antecedentes.component.scss',
})
export class AntecedentesComponent {
  private evolutionOrderStore = inject(EvolutionOrderStore);
  private erroresForm = inject(ErroesformService);
  public esRequerido = input<boolean>();
  public enviarData = output<Antecedentes>();
  form = new FormAntecedentes();
  constructor() {
    effect(() => {
      const data = this.evolutionOrderStore.evolution();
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
      const evolucion = this.evolutionOrderStore.evolution();
      if (evolucion) {
        this.setDatosFormulario(evolucion);
      }
    });
  }
  public enviarDatos() {
    if (this.form.valid) {
      this.enviarData.emit(this.form.value);
    }
    this.erroresForm.mostrarErroresFormulario(this.form);
  }
  setDatosFormulario(data: DTOEvolutionRecordReceive): void {
    console.log('llego este evo: ', data);
    const datos = PerinatologiaApiMapper.fromApi(data);
    this.form.patchValue(datos.antecedentes);
  }
}
