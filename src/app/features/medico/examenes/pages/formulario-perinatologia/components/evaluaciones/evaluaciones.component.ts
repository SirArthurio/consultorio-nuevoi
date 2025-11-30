import { Component, effect, inject, input, output } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { FormEvaluaciones } from './form-evaluaciones';
import { CheckboxModule } from 'primeng/checkbox';
import { ErroesformService } from '@core/shared/service/ErroresForm/erroesform.service';
import { DTOEvolutionRecordReceive } from '@core/shared/types';
import { EvolutionOrderStore } from 'src/app/features/medico/evolutionOrder/store/evolutionOrder.Store';
import { PerinatologiaApiMapper } from '../../factory/factoy-perinatologia';
import { SignosVitales } from '../../model';
import { HaCambiadoComponent } from '../../../../components/ha-cambiado/ha-cambiado.component';

@Component({
  selector: 'app-evaluaciones',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    CheckboxModule,
    HaCambiadoComponent,
  ],
  templateUrl: './evaluaciones.component.html',
  styleUrl: './evaluaciones.component.scss',
})
export class EvaluacionesComponent {
  public form = new FormEvaluaciones();
  private evolutionOrderStore = inject(EvolutionOrderStore);
  private erroresForm = inject(ErroesformService);
  public esRequerido = input<boolean>();
  public enviarData = output<SignosVitales>();

  constructor() {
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
    console.log('Datos recibidos:', data);
    const datos = PerinatologiaApiMapper.fromApi(data);

    console.log('Evaluaciones a setear:', datos.evaluaciones);

    const evaluaciones = {
      psychologyEvaluation: !!datos.evaluaciones.psychologyEvaluation,
      nutritionEvaluation: !!datos.evaluaciones.nutritionEvaluation,
      dentistryEvaluation: !!datos.evaluaciones.dentistryEvaluation,
    };

    console.log('Evaluaciones convertidas:', evaluaciones);

    setTimeout(() => {
      this.form.patchValue(evaluaciones, { emitEvent: false });
      console.log('Form después de patch:', this.form.value);
    }, 0);
  }
}
