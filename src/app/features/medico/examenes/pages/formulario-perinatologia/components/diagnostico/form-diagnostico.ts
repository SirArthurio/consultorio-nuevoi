import { FormArray, FormControl, FormGroup } from '@angular/forms';
import { Diagnostico, DiagnosticoItem } from '../../model';

export class FormDiagnostico extends FormGroup {
  constructor() {
    super({
      icdCodes: new FormArray([]),
      observation: new FormControl(''),
    });
  }

  get icdCodes(): FormArray {
    return this.get('icdCodes') as FormArray;
  }

  get observation(): FormControl<string> {
    return this.get('observation') as FormControl<string>;
  }

  addDiagnosis(item: DiagnosticoItem): void {
    this.icdCodes.push(
      new FormGroup({
        code: new FormControl(item.code),
        description: new FormControl(item.description),
      })
    );
  }

  removeDiagnosis(index: number): void {
    this.icdCodes.removeAt(index);
  }

  getModel(): Diagnostico {
    return {
      icdCodes: this.icdCodes.value as DiagnosticoItem[],
      observation: this.observation.value,
    };
  }
}
