import { FormControl, FormGroup, Validators } from '@angular/forms';

export interface PerinatologiaFormModel {
  evolutionRecordNumber?: number;
  consultationReason: string;
  generalCondition: {
    id: number;
    name: string;
    color?: string;
  };
  cardioPulmonary: string;
  abdomen: string;
  genitals: string;
  centralNervousSystem: string;
  extremities: string;
  analysis: string;
  medicalPlan: string;
  generalConditionId: number;
}

export class FormularioPerinatologia extends FormGroup {
  constructor() {
    super({
      evolutionRecordNumber: new FormControl<number>(0),
      consultationReason: new FormControl<string>('', [Validators.required]),
      generalCondition: new FormGroup({
        id: new FormControl<number>(0, [Validators.required]),
        name: new FormControl<string>(''),
        color: new FormControl<string>(''),
      }),
      cardioPulmonary: new FormControl<string>(''),
      abdomen: new FormControl<string>(''),
      genitals: new FormControl<string>(''),
      centralNervousSystem: new FormControl<string>(''),
      extremities: new FormControl<string>(''),
      analysis: new FormControl<string>(''),
      medicalPlan: new FormControl<string>(''),
      generalConditionId: new FormControl<number>(0),
    });
  }

  get evolutionRecordNumber(): FormControl<number> {
    return this.get('evolutionRecordNumber') as FormControl<number>;
  }

  get consultationReason(): FormControl<string> {
    return this.get('consultationReason') as FormControl<string>;
  }

  get generalCondition(): FormGroup {
    return this.get('generalCondition') as FormGroup;
  }

  get cardioPulmonary(): FormControl<string> {
    return this.get('cardioPulmonary') as FormControl<string>;
  }

  get abdomen(): FormControl<string> {
    return this.get('abdomen') as FormControl<string>;
  }

  get genitals(): FormControl<string> {
    return this.get('genitals') as FormControl<string>;
  }

  get centralNervousSystem(): FormControl<string> {
    return this.get('centralNervousSystem') as FormControl<string>;
  }

  get extremities(): FormControl<string> {
    return this.get('extremities') as FormControl<string>;
  }

  get analysis(): FormControl<string> {
    return this.get('analysis') as FormControl<string>;
  }

  get medicalPlan(): FormControl<string> {
    return this.get('medicalPlan') as FormControl<string>;
  }

  get generalConditionId(): FormControl<number> {
    return this.get('generalConditionId') as FormControl<number>;
  }

  getModel(): PerinatologiaFormModel {
    const rawValue = this.getRawValue();

    return {
      evolutionRecordNumber: rawValue.evolutionRecordNumber || 0,
      consultationReason: rawValue.consultationReason || '',
      generalCondition: {
        id: rawValue.generalCondition?.id || 0,
        name: rawValue.generalCondition?.name || '',
        color: rawValue.generalCondition?.color || '',
      },
      cardioPulmonary: rawValue.cardioPulmonary || '',
      abdomen: rawValue.abdomen || '',
      genitals: rawValue.genitals || '',
      centralNervousSystem: rawValue.centralNervousSystem || '',
      extremities: rawValue.extremities || '',
      analysis: rawValue.analysis || '',
      medicalPlan: rawValue.medicalPlan || '',
      generalConditionId: rawValue.generalConditionId || 0,
    };
  }
}
