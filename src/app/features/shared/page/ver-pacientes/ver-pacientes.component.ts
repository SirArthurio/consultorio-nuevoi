import { Component, effect, inject, signal } from '@angular/core';
import { FiltroService } from '@core/shared/components/filtro/filtro.service';
import { PaginationService } from '@core/shared/components/pagination/pagination.service';

import { TableComponent } from '@core/shared/components/table/table.component';
import { keys } from '@core/shared/constants';
import { statusCompetencia } from '@core/shared/enums/status-competencia-type.enum';
import { injectQuery } from '@tanstack/angular-query-experimental';
import { medicoStore } from 'src/app/features/medico/store/medico.store';
import { PacienteStore } from '../../store/paciente.store';

@Component({
  selector: 'app-ver-medicos',
  imports: [TableComponent],
  templateUrl: './ver-pacientes.component.html',
  styleUrl: './ver-pacientes.component.scss',
})
export default class VerPacientesComponent {
  //servicios
  filtroService = inject(FiltroService);
  paginationService = inject(PaginationService);
  //store
  pacienteStore = inject(PacienteStore);
  //variables
  currentPage = signal(1);
  totalPages = signal(1);
  filtroMedicos = '';
  status = signal<statusCompetencia>(statusCompetencia.activo);

  obtenerPaginaActual = effect(() => {
    this.currentPage.set(this.paginationService.currentPage());
  });

  obtenerStatusActual = effect(() => {
    const status = this.filtroService.currentFiltro();
    if (status) {
      this.status.set(status as statusCompetencia);
    }
  });
  asd() {
    this.obtenerPacientes.data()?.data;
  }

  obtenerPacientes = injectQuery(() => ({
    queryKey: [keys.paciente, this.status(), this.currentPage()],
    queryFn: async () => {
      try {
        console.log('data antes: ', this.status(), this.currentPage());
        const response = await this.pacienteStore.getAllPacientes(
          this.currentPage()
        );
        if (!response) throw Error;
        console.log('data: ', response);
        return response;
      } catch (error) {
        throw error;
      }
    },
    staleTime: 1000 * 60,
  }));
}
