import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Secretarie } from '@core/shared/types';

export class FormSecretaria extends FormGroup {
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
      dateOfBirth: new FormControl(new Date(), Validators.required),
      birthPlace: new FormControl('', Validators.required),

      email: new FormControl('', [Validators.required, Validators.email]),
      password: new FormControl('', [
        Validators.required,
        Validators.minLength(6),
      ]),
    });
  }

  get name(): FormControl<string> {
    return this.get('name') as FormControl;
  }
  get lastName(): FormControl<string> {
    return this.get('lastName') as FormControl;
  }
  get email(): FormControl<string> {
    return this.get('email') as FormControl;
  }
  get password(): FormControl<string> {
    return this.get('password') as FormControl;
  }
  get documentType(): FormControl<string> {
    return this.get('documentType') as FormControl;
  }
  get documentNumber(): FormControl<string> {
    return this.get('documentNumber') as FormControl;
  }
  get genre(): FormControl<string> {
    return this.get('genre') as FormControl;
  }
  get dateOfBirth(): FormControl<Date> {
    return this.get('dateOfBirth') as FormControl;
  }
  get birthPlace(): FormControl<string> {
    return this.get('birthPlace') as FormControl;
  }

  getModel(): Secretarie {
    return {
      documentType: this.documentType.value,
      documentNumber: this.documentNumber.value,
      name: this.name.value,
      lastName: this.lastName.value,
      genre: this.genre.value,
      dateOfBirth: this.dateOfBirth.value,
      birthPlace: this.birthPlace.value,
      email: this.email.value,
      password: this.password.value,
    };
  }
}
