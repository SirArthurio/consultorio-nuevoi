import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Afilliation, DTOPatientEdit } from '@core/shared/types';

export class FormEditAfiliation extends FormGroup {
  constructor() {
    super({
      startDateCurrentAffilliation: new FormControl('', Validators.required),
      epsId: new FormControl('', Validators.required),
    });
  }
  get startDateCurrentAffilliation(): FormControl<string> {
    return this.get('startDateCurrentAffilliation') as FormControl;
  }

  get epsId(): FormControl<string> {
    return this.get('epsId') as FormControl;
  }

  getModel(): Afilliation {
    const afiliacion: Afilliation = {
      startDateCurrentAffilliation: this.startDateCurrentAffilliation.value,
      epsId: parseInt(this.epsId.value),
    };
    return afiliacion;
  }
}
