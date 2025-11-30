import {
  Perinatologia,
  Antecedentes,
  SignosVitales,
  Evaluaciones,
  Diagnostico,
} from '../model';

export class PerinatologiaApiMapper {
  /**
   * Convierte la respuesta del backend (cruda) a la estructura del frontend
   */
  static fromApi(data: any): Perinatologia {
    const antecedentes: Antecedentes = {
      currentIllness: data.currentIllness,
      pathology: data.pathology,
      allergy: data.allergy,
      toxin: data.toxin,
      smoke: data.smoke,
      hospitalized: data.hospitalized,
      familyHistory: data.familyHistory,
      surgical: data.surgical,
      menarche: data.menarche,
      mestrualCycles: data.mestrualCycles,
      planning: data.planning,
      vaccines: data.vaccines,
      plannedPregnancy: data.plannedPregnancy,
      obstetric: data.obstetric,
    };

    const signosVitales: SignosVitales = {
      bloodPressure: data.bloodPressure,
      heartRate: data.heartRate,
      respiratoryRate: data.respiratoryRate,
      weight: data.weight,
      height: data.height,
      bodyMassIndex: data.bodyMassIndex,
    };

    const evaluaciones: Evaluaciones = {
      psychologyEvaluation: data.psychologyEvaluation,
      nutritionEvaluation: data.nutritionEvaluation,
      dentistryEvaluation: data.dentistryEvaluation,
    };

    const diagnostico: Diagnostico = {
      id: (data.diagnosis?.icd || []).map((d: any) => d.code),
      icdCodes: (data.diagnosis?.icd || []).map((d: any) => ({
        code: d.code,
        description: d.description,
      })),
      observation: data.diagnosis?.observation || '',
    };

    return {
      evolutionRecordNumber: data.evolutionRecordNumber,
      consultationReason: data.consultationReason,
      generalCondition: data.generalCondition,
      cardioPulmonary: data.cardioPulmonary,
      abdomen: data.abdomen,
      genitals: data.genitals,
      centralNervousSystem: data.centralNervousSystem,
      extremities: data.extremities,
      analysis: data.analysis,
      medicalPlan: data.medicalPlan,
      generalConditionId: data.generalCondition?.id ?? 0,

      antecedentes,
      signosVitales,
      evaluaciones,
      diagnostico,
    };
  }

  /**
   * Convierte la estructura del frontend (formularios) al formato del backend
   */
  static toApi(model: Perinatologia): any {
    return {
      evolutionRecordNumber: model.evolutionRecordNumber,
      consultationReason: model.consultationReason,
      generalConditionId: model.generalCondition.id,
      cardioPulmonary: model.cardioPulmonary,
      abdomen: model.abdomen,
      genitals: model.genitals,
      centralNervousSystem: model.centralNervousSystem,
      extremities: model.extremities,
      analysis: model.analysis,
      medicalPlan: model.medicalPlan,

      ...model.antecedentes,
      ...model.signosVitales,
      ...model.evaluaciones,

      diagnosis: {
        icd: model.diagnostico.icdCodes.map((i) => ({
          code: i.code,
          description: i.description,
        })),
        observation: model.diagnostico.observation,
      },
    };
  }
}
