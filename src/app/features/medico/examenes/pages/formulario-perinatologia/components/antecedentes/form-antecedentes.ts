import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Antecedentes } from '../../model';

export class FormAntecedentes extends FormGroup {
  constructor() {
    super({
      currentIllness: new FormControl(''),
      pathology: new FormControl(''),
      allergy: new FormControl(''),
      toxin: new FormControl(''),
      smoke: new FormControl(false),
      hospitalized: new FormControl(false),
      familyHistory: new FormControl(''),
      surgical: new FormControl(''),
      menarche: new FormControl<number | null>(null),
      mestrualCycles: new FormControl(''),
      planning: new FormControl(''),
      vaccines: new FormControl(''),
      plannedPregnancy: new FormControl(false),
      obstetric: new FormControl(''),
    });
  }

  get currentIllness(): FormControl<string> {
    return this.get('currentIllness') as FormControl<string>;
  }

  get pathology(): FormControl<string> {
    return this.get('pathology') as FormControl<string>;
  }

  get allergy(): FormControl<string> {
    return this.get('allergy') as FormControl<string>;
  }

  get toxin(): FormControl<string> {
    return this.get('toxin') as FormControl<string>;
  }

  get smoke(): FormControl<boolean> {
    return this.get('smoke') as FormControl<boolean>;
  }

  get hospitalized(): FormControl<boolean> {
    return this.get('hospitalized') as FormControl<boolean>;
  }

  get familyHistory(): FormControl<string> {
    return this.get('familyHistory') as FormControl<string>;
  }

  get surgical(): FormControl<string> {
    return this.get('surgical') as FormControl<string>;
  }

  get menarche(): FormControl<number | null> {
    return this.get('menarche') as FormControl<number | null>;
  }

  get mestrualCycles(): FormControl<string> {
    return this.get('mestrualCycles') as FormControl<string>;
  }

  get planning(): FormControl<string> {
    return this.get('planning') as FormControl<string>;
  }

  get vaccines(): FormControl<string> {
    return this.get('vaccines') as FormControl<string>;
  }

  get plannedPregnancy(): FormControl<boolean> {
    return this.get('plannedPregnancy') as FormControl<boolean>;
  }

  get obstetric(): FormControl<string> {
    return this.get('obstetric') as FormControl<string>;
  }

  getModel(): Antecedentes {
    return {
      currentIllness: this.currentIllness.value,
      pathology: this.pathology.value,
      allergy: this.allergy.value,
      toxin: this.toxin.value,
      smoke: this.smoke.value,
      hospitalized: this.hospitalized.value,
      familyHistory: this.familyHistory.value,
      surgical: this.surgical.value,
      menarche: this.menarche.value,
      mestrualCycles: this.mestrualCycles.value,
      planning: this.planning.value,
      vaccines: this.vaccines.value,
      plannedPregnancy: this.plannedPregnancy.value,
      obstetric: this.obstetric.value,
    };
  }
}
