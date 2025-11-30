import { Injectable } from '@angular/core';
import { FormGroup } from '@angular/forms';

@Injectable({
  providedIn: 'root',
})
export class IMCService {
  constructor() {}
  getEstadoIMC(imc: number): string {
    if (!imc) return '';
    if (imc < 18.5) return 'Bajo peso';
    if (imc < 25) return 'Peso normal';
    if (imc < 30) return 'Sobrepeso';
    if (imc < 35) return 'Obesidad grado I';
    if (imc < 40) return 'Obesidad grado II';
    return 'Obesidad grado III';
  }
  getColorIMC(imc: number): string {
    if (!imc) return '';
    if (imc < 18.5) return 'text-blue-600';
    if (imc < 25) return 'text-green-600';
    if (imc < 30) return 'text-yellow-600';
    if (imc < 35) return 'text-orange-600';
    return 'text-red-600';
  }
  calcularIMC(weight: number, height: number, historia: FormGroup): void {
    if (weight && height && height > 0) {
      const heightMeters = height / 100;
      const imc = weight / (heightMeters * heightMeters);
      historia.get('bodyMassIndex')?.setValue(imc);
    } else {
      historia.get('bodyMassIndex')?.setValue(null);
    }
  }
}
