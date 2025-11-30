import { DTOItemsExamResult } from './DTOItemExamResult';

export type DTOExamResultsGet = {
  items: [DTOItemsExamResult];
  medicalOrderTypeExamination: {
    id: 6;
  };
  id: 1;
  createdAt: string;
  updatedAt: string;
  realizationDate: string;
  observations: string;
};
