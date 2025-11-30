export interface Prescription {
  indications: string;
  prescriptionMedicationItems: PrescriptionMedicationItems[];
}
export interface PrescriptionMedicationItems {
  quantity: number;
  dosage: string;
  frequency: string;
  duration: string;
  medicationId: number;
  medicationName?: string;
  administrationRouteId: number;
}
