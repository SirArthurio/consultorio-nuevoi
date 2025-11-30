import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Afilliation, DTOPatientEdit } from '@core/shared/types';

export class FormAfiliation extends FormGroup {
  constructor() {
    super({
      startDateCurrentAffilliation: new FormControl('', Validators.required),
      epsId: new FormControl('', Validators.required),
    });
  }
  get startDateCurrentAffilliation(): FormControl<string | Date> {
    return this.get('startDateCurrentAffilliation') as FormControl;
  }

  get epsId(): FormControl<string> {
    return this.get('epsId') as FormControl;
  }

  getModel(): Afilliation {
    const afiliacion: Afilliation = {
      startDateCurrentAffilliation: new Date(
        this.startDateCurrentAffilliation.value
      )
        .toISOString()
        .split('T')[0],
      epsId: parseInt(this.epsId.value),
    };
    return afiliacion;
  }
}
