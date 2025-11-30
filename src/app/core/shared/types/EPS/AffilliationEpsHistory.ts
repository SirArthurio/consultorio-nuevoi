import { EPS } from "./EPS";

export type AffilliationEpsHistory ={
    id?: number;
    createdAt?: string;
    updatedAt?: string ;
    startDate: string;
    endDate?: string ;
    eps: EPS;
}