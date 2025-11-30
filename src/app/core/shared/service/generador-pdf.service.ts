import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '@environments/environment';

@Injectable({
  providedIn: 'root',
})
export class GeneradorPDFService {
  http = inject(HttpClient);
  API = environment.api;
  constructor() {}
  getPdf(type: string, id: number): Observable<Blob> {
    return this.http.get(`${this.API}/output-medicals/${type}/${id}`, {
      responseType: 'blob',
    });
  }
  getEvoPdf(id: number): Observable<Blob> {
    return this.http.get(`${this.API}/output-medicals/evolution-record/${id}`, {
      responseType: 'blob',
    });
  }
  getResultPdf(id: number): Observable<Blob> {
    return this.http.get(
      `${this.API}/output-medicals/examination-result/${id}`,
      {
        responseType: 'blob',
      }
    );
  }
  abrirPdf(type: string, id: number) {
    this.getPdf(type, id).subscribe((blob: Blob) => {
      const file = new Blob([blob], { type: 'application/pdf' });
      const fileURL = URL.createObjectURL(file);
      window.open(fileURL, '_blank');
    });
  }
  abrirEvoPdf(id: number) {
    this.getEvoPdf(id).subscribe((blob: Blob) => {
      const file = new Blob([blob], { type: 'application/pdf' });
      const fileURL = URL.createObjectURL(file);
      window.open(fileURL, '_blank');
    });
  }
  abrirResultPdf(id: number) {
    this.getResultPdf(id).subscribe((blob: Blob) => {
      const file = new Blob([blob], { type: 'application/pdf' });
      const fileURL = URL.createObjectURL(file);
      window.open(fileURL, '_blank');
    });
  }
  descargarPDF(type: string, id: number) {
    this.getPdf(type, id).subscribe((blob) => {
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `OrdenMedica-${type}.pdf`;
      link.click();
      window.URL.revokeObjectURL(url);
    });
  }
  descargarEvoPDF(id: number) {
    this.getEvoPdf(id).subscribe((blob) => {
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'MedicalEvolution.pdf';
      link.click();
      window.URL.revokeObjectURL(url);
    });
  }
  descargarResultPdf(id: number) {
    this.getResultPdf(id).subscribe((blob) => {
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'ResultadosMedicos.pdf';
      link.click();
      window.URL.revokeObjectURL(url);
    });
  }
}
