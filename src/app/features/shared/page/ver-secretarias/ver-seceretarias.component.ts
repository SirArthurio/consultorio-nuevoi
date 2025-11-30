import { Component, effect, inject, signal } from '@angular/core';
import { FiltroService } from '@core/shared/components/filtro/filtro.service';
import { PaginationService } from '@core/shared/components/pagination/pagination.service';

import { TableComponent } from '@core/shared/components/table/table.component';
import { keys } from '@core/shared/constants';
import { statusCompetencia } from '@core/shared/enums/status-competencia-type.enum';
import { injectQuery } from '@tanstack/angular-query-experimental';
import { medicoStore } from 'src/app/features/medico/store/medico.store';
import { Secretariastore } from '../../store/secretaria.store';

@Component({
  selector: 'app-ver-medicos',
  imports: [TableComponent],
  templateUrl: './ver-seceretarias.component.html',
  styleUrl: './ver-seceretarias.component.scss',
})
export default class VerSecretariasComponent {
  //servicios
  filtroService = inject(FiltroService);
  paginationService = inject(PaginationService);
  //store
  secretariaStore = inject(Secretariastore);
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
    this.obtenerSecretarias.data()?.data;
  }

  obtenerSecretarias = injectQuery(() => ({
    queryKey: [keys.secretaria, this.status(), this.currentPage()],
    queryFn: async () => {
      try {
        console.log('data antes: ', this.status(), this.currentPage());
        const response = await this.secretariaStore.getAllSecretarias(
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
