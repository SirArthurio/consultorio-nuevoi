import { FormControl, FormGroup, Validators } from '@angular/forms';
import { SignosVitales } from '../../model';

export class FormSignosVitales extends FormGroup {
  constructor() {
    super({
      bloodPressure: new FormControl('', [Validators.required]),
      heartRate: new FormControl<number>(0, [Validators.required]),
      respiratoryRate: new FormControl<number>(0, [Validators.required]),
      weight: new FormControl<number>(0, [Validators.required]),
      height: new FormControl<number>(0, [Validators.required]),
      bodyMassIndex: new FormControl<number>(0, [Validators.required]),
    });
  }

  get bloodPressure(): FormControl<string> {
    return this.get('bloodPressure') as FormControl<string>;
  }

  get heartRate(): FormControl<number> {
    return this.get('heartRate') as FormControl<number>;
  }

  get respiratoryRate(): FormControl<number> {
    return this.get('respiratoryRate') as FormControl<number>;
  }

  get weight(): FormControl<number> {
    return this.get('weight') as FormControl<number>;
  }

  get height(): FormControl<number> {
    return this.get('height') as FormControl<number>;
  }

  get bodyMassIndex(): FormControl<number> {
    return this.get('bodyMassIndex') as FormControl<number>;
  }

  getModel(): SignosVitales {
    return {
      bloodPressure: this.bloodPressure.value,
      heartRate: this.heartRate.value,
      respiratoryRate: this.respiratoryRate.value,
      weight: this.weight.value,
      height: this.height.value,
      bodyMassIndex: this.bodyMassIndex.value,
    };
  }
}
