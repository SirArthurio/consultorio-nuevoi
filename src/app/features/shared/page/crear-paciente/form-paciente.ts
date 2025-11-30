import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Patient } from '@core/shared/types';

export class FormPaciente extends FormGroup {
  constructor() {
    super({
      documentType: new FormControl('', Validators.required),
      documentNumber: new FormControl('', [
        Validators.required,
        Validators.pattern('^[0-9]*$'),
      ]),
      name: new FormControl('', [Validators.required, Validators.minLength(2)]),
      lastName: new FormControl('', [
        Validators.required,
        Validators.minLength(2),
      ]),
      genre: new FormControl('', Validators.required),
      dateOfBirth: new FormControl<Date | string>('', Validators.required),
      birthPlace: new FormControl('', Validators.required),
      address: new FormControl('', Validators.required),
      profession: new FormControl('', Validators.required),
      bloodType: new FormControl('', Validators.required),
      maritalStatus: new FormControl('', Validators.required),
      phoneNumber: new FormControl(0, [Validators.pattern('^[0-9]*$')]),
    });
  }

  get name(): FormControl<string> {
    return this.get('name') as FormControl;
  }
  get lastName(): FormControl<string> {
    return this.get('lastName') as FormControl;
  }
  get documentType(): FormControl<string> {
    return this.get('documentType') as FormControl;
  }
  get documentNumber(): FormControl<string> {
    return this.get('documentNumber') as FormControl;
  }
  get phoneNumber(): FormControl<number> {
    return this.get('phoneNumber') as FormControl;
  }
  get genre(): FormControl<string> {
    return this.get('genre') as FormControl;
  }
  get dateOfBirth(): FormControl<Date | string> {
    return this.get('dateOfBirth') as FormControl;
  }
  get birthPlace(): FormControl<string> {
    return this.get('birthPlace') as FormControl;
  }
  get address(): FormControl<string> {
    return this.get('address') as FormControl;
  }
  get profession(): FormControl<string> {
    return this.get('profession') as FormControl;
  }
  get bloodType(): FormControl<string> {
    return this.get('bloodType') as FormControl;
  }
  get maritalStatus(): FormControl<string> {
    return this.get('maritalStatus') as FormControl;
  }

  getModel(): Patient {
    return {
      documentType: this.documentType.value,
      documentNumber: this.documentNumber.value,
      name: this.name.value,
      lastName: this.lastName.value!,
      phoneNumber: this.phoneNumber.value,
      genre: this.genre.value!,
      dateOfBirth: new Date(this.dateOfBirth.value).toISOString().split('T')[0],
      birthPlace: this.birthPlace.value!,
      address: this.address.value!,
      profession: this.profession.value!,
      bloodType: this.bloodType.value!,
      maritalStatus: this.maritalStatus.value!,
    };
  }
}
