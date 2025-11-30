import { inject, Injectable } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { DTOEvolutionRecordReceive } from '@core/shared/types';
import { EvolutionOrderStore } from 'src/app/features/medico/evolutionOrder/store/evolutionOrder.Store';

@Injectable({
  providedIn: 'root',
})
export class ChangeService {
  perinatologiaStore = inject(EvolutionOrderStore);
  private valoresOriginales() {
    return this.perinatologiaStore.valoresOriginales();
  }
  constructor() {}
  revertirCambio(campo: string, form: FormGroup) {
    const control = form.get(campo);
    if (control && this.valoresOriginales()) {
      const valorOriginal =
        this.valoresOriginales()[campo as keyof DTOEvolutionRecordReceive];
      control.setValue(valorOriginal);
      control.markAsPristine();
    }
  }
  haCambiado(campo: string, form: FormGroup): boolean {
    if (!campo || !this.valoresOriginales()) return false;

    if (campo === 'generalCondition') {
      const actual = form.get('generalCondition.name')?.value;
      const original = this.valoresOriginales().generalCondition?.name;
      return actual !== original;
    }

    if (campo === 'diagnosis') {
      const actual = form.get('diagnosis')?.value;
      const original = this.valoresOriginales().diagnosis;

      if (!original || !Array.isArray(original)) {
        return actual?.icdCodes?.some(
          (icd: any) => icd.code || icd.description
        );
      }

      if (actual.observation !== original[0]?.observation) return true;

      const currentCodes = actual.icdCodes || [];
      const originalCodes = original[0]?.icdCodes || [];

      if (currentCodes.length !== originalCodes.length) return true;

      return currentCodes.some(
        (code: any, i: number) =>
          code.code !== originalCodes[i]?.code ||
          code.description !== originalCodes[i]?.description
      );
    }

    const actual = form.get(campo)?.value;
    const original =
      this.valoresOriginales()[campo as keyof DTOEvolutionRecordReceive];

    if (typeof actual === 'string' && typeof original === 'string') {
      return actual.trim().toLowerCase() !== original.trim().toLowerCase();
    }

    if (typeof actual === 'number' || typeof original === 'number') {
      return Number(actual) !== Number(original);
    }

    if (typeof actual === 'boolean' || typeof original === 'boolean') {
      return Boolean(actual) !== Boolean(original);
    }

    return actual !== original;
  }
}
