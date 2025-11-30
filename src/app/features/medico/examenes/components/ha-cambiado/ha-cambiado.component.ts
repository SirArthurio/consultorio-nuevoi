import { Component, inject, input } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ChangeService } from './service/change.service';
import { ErroesformService } from '@core/shared/service/ErroresForm/erroesform.service';
import { EvolutionOrderService } from '../../../evolutionOrder/service/evolution-order.service';
import { EvolutionOrderStore } from '../../../evolutionOrder/store/evolutionOrder.Store';
import { DTOEvolutionRecordReceive } from '@core/shared/types';

@Component({
  selector: 'app-ha-cambiado',
  imports: [CommonModule],
  templateUrl: './ha-cambiado.component.html',
  styleUrl: './ha-cambiado.component.css',
})
export class HaCambiadoComponent {
  changeService = inject(ChangeService);
  form = input.required<FormGroup>();
  campo = input.required<string>();
  evolutionOrderStore = inject(EvolutionOrderStore);
  formValidationService = inject(ErroesformService);

  get valoresOriginales() {
    return this.evolutionOrderStore.valoresOriginales();
  }

  haCambiado(campo: string): boolean {
    return this.changeService.haCambiado(campo, this.form());
  }
  revertirCambio(campo: string) {
    this.changeService.revertirCambio(campo, this.form());
  }
  isFieldInvalid(campo: string) {
    return this.formValidationService.isInvalid(campo, this.form());
  }
  getErrorMessage(): string[] {
    return this.formValidationService.mostrarErroresFormulario(this.form());
  }
  valorOriginal(): any {
    const campo = this.campo();
    const valores = this.valoresOriginales;
    return campo in valores
      ? valores[campo as keyof DTOEvolutionRecordReceive]
      : '';
  }
}
