import { FormArray, FormControl, FormGroup, Validators } from '@angular/forms';
import { Doctor, DTODoctor, DTOEditDoctor } from '@core/shared/types';
import { DoctorPayload } from 'src/app/features/medico/models/payloads/medico-payload';

export class FormMedico extends FormGroup {
  constructor() {
    super({
      documentType: new FormControl<string>('', {
        nonNullable: true,
        validators: [Validators.required],
      }),
      genre: new FormControl<string>('', {
        nonNullable: true,
        validators: [Validators.required],
      }),
      documentNumber: new FormControl<string>('', {
        nonNullable: true,
        validators: [Validators.required, Validators.pattern('^[0-9]*$')],
      }),
      name: new FormControl<string>('', {
        nonNullable: true,
        validators: [Validators.required, Validators.minLength(2)],
      }),
      lastName: new FormControl<string>('', {
        nonNullable: true,
        validators: [Validators.required, Validators.minLength(2)],
      }),
      birthPlace: new FormControl<string>('', {
        nonNullable: true,
        validators: [Validators.required],
      }),
      dateOfBirth: new FormControl<Date>(new Date(), {
        nonNullable: true,
        validators: [Validators.required],
      }),
      specialtiesId: new FormControl<number[]>([], {
        nonNullable: true,
        validators: [Validators.required],
      }),

      rethusNumber: new FormControl<string>('', {
        nonNullable: true,
        validators: [Validators.required],
      }),
      email: new FormControl<string>('', {
        nonNullable: true,
        validators: [Validators.required, Validators.email],
      }),
      password: new FormControl<string>('', {
        nonNullable: true,
        validators: [Validators.required],
      }),
      role: new FormControl<string>('doctor', {
        nonNullable: true,
        validators: [Validators.required],
      }),
    });
  }
  get documentType(): FormControl<string> {
    return this.get('documentType') as FormControl<string>;
  }

  get genre(): FormControl<string> {
    return this.get('genre') as FormControl<string>;
  }

  get documentNumber(): FormControl<string> {
    return this.get('documentNumber') as FormControl<string>;
  }

  get name(): FormControl<string> {
    return this.get('name') as FormControl<string>;
  }

  get lastName(): FormControl<string> {
    return this.get('lastName') as FormControl<string>;
  }

  get birthPlace(): FormControl<string> {
    return this.get('birthPlace') as FormControl<string>;
  }

  get dateOfBirth(): FormControl<Date> {
    return this.get('dateOfBirth') as FormControl<Date>;
  }

  get specialtiesId(): FormControl<number[]> {
    return this.get('specialtiesId') as FormControl<number[]>;
  }

  get rethusNumber(): FormControl<string> {
    return this.get('rethusNumber') as FormControl<string>;
  }

  get email(): FormControl<string> {
    return this.get('email') as FormControl<string>;
  }

  get password(): FormControl<string> {
    return this.get('password') as FormControl<string>;
  }

  get role(): FormControl<string> {
    return this.get('role') as FormControl<string>;
  }
  public getModel(): DoctorPayload {
    const medico: DoctorPayload = {
      name: this.name.value,
      lastName: this.lastName.value,
      birthPlace: this.birthPlace.value,
      email: this.email.value,
      documentNumber: this.documentNumber.value,
      documentType: this.documentType.value,
      dateOfBirth: this.dateOfBirth.value,
      genre: this.genre.value,
      password: this.password.value,
      specialtiesId: this.specialtiesId.value,
      rethusNumber: this.rethusNumber.value,
    };

    return medico;
  }
  public editMedico(): DTOEditDoctor {
    const edit: DTOEditDoctor = {
      specialtyId: this.specialtiesId.value,
    };
    return edit;
  }
}
