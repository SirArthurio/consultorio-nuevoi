import { Component, effect, inject, input, output } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { FormSignosVitales } from './form-signos-vitales';
import { InputTextModule } from 'primeng/inputtext';
import { InputNumberModule } from 'primeng/inputnumber';
import { SignosVitales } from '../../model';
import { ErroesformService } from '@core/shared/service/ErroresForm/erroesform.service';
import { DTOEvolutionRecordReceive } from '@core/shared/types';
import { EvolutionOrderStore } from 'src/app/features/medico/evolutionOrder/store/evolutionOrder.Store';
import { PerinatologiaApiMapper } from '../../factory/factoy-perinatologia';
import { IMCService } from '../../service/imc.service';

@Component({
  selector: 'app-signos-vitales',
  imports: [ReactiveFormsModule, InputTextModule, InputNumberModule],
  templateUrl: './signos-vitales.component.html',
  styleUrl: './signos-vitales.component.scss',
})
export class SignosVitalesComponent {
  public form = new FormSignosVitales();
  private evolutionOrderStore = inject(EvolutionOrderStore);
  private erroresForm = inject(ErroesformService);
  private _imcService = inject(IMCService);
  public esRequerido = input<boolean>();

  public enviarData = output<SignosVitales>();
  constructor() {
    this.ObtenerAlturaYPesoYCalcular();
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
  ObtenerAlturaYPesoYCalcular() {
    this.form.weight.valueChanges.subscribe(() => this.calcularIMC());
    this.form.height.valueChanges.subscribe(() => this.calcularIMC());
  }
  calcularIMC(): void {
    const weight = this.form.weight.value;
    const height = this.form.height.value;
    this._imcService.calcularIMC(weight, height, this.form);
  }

  setDatosFormulario(data: DTOEvolutionRecordReceive): void {
    console.log('llego este evo: ', data);
    const datos = PerinatologiaApiMapper.fromApi(data);
    this.form.patchValue(datos.signosVitales);
  }
}
