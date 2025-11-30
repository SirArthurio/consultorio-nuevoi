import { FormControl, FormGroup } from '@angular/forms';
import { Evaluaciones } from '../../model';

export class FormEvaluaciones extends FormGroup {
  constructor() {
    super({
      psychologyEvaluation: new FormControl(false),
      nutritionEvaluation: new FormControl(false),
      dentistryEvaluation: new FormControl(false),
    });
  }

  get psychologyEvaluation(): FormControl<boolean> {
    return this.get('psychologyEvaluation') as FormControl<boolean>;
  }

  get nutritionEvaluation(): FormControl<boolean> {
    return this.get('nutritionEvaluation') as FormControl<boolean>;
  }

  get dentistryEvaluation(): FormControl<boolean> {
    return this.get('dentistryEvaluation') as FormControl<boolean>;
  }

  getModel(): Evaluaciones {
    return {
      psychologyEvaluation: this.psychologyEvaluation.value,
      nutritionEvaluation: this.nutritionEvaluation.value,
      dentistryEvaluation: this.dentistryEvaluation.value,
    };
  }
}
