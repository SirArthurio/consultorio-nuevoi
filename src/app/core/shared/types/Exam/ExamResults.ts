import { ItemsExamResult } from './ItemExamResult';

export type ExamResult = {
  realizationDate: string;
  observations: string;
  items: [ItemsExamResult];
};
