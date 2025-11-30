import { Component, effect, inject, input, signal } from '@angular/core';
import { AvatarModule } from 'primeng/avatar';
import { headerDasboard } from '../../constants/text.headerDashboardEstudiante.const';
import { HeaderDashboardComponent } from 'src/app/features/shared/dashboard/components/header-dashboard/header-dashboard.component';
import { headerDasboardType } from '../../dashboard/dashboard.type';
import { CarruselComponent } from '@core/shared/components/carrusel/carrusel.component';
import { InicioImg } from '@core/shared/constants/inicioImg.constant';
import { CardTextDownComponent } from '@core/shared/components/card/card-text-down/card-text-down.component';
import { AnimateOnScrollModule } from 'primeng/animateonscroll';
import { CommonModule } from '@angular/common';
import { NuestrasInstalacionesComponent } from '../nuestras-instalaciones/nuestras-instalaciones.component';
import { InicioComponent } from '../inicio/inicio.component';
import { ServiciosComponent } from '../servicios/servicios.component';
import { SobreNosotrosComponent } from '../sobre-nosotros/sobre-nosotros.component';
import { ContactoComponent } from '../contacto/contacto.component';

interface dashboardData {
  // convocatoria: convocatoria;
  header: headerDasboardType;
}
@Component({
  selector: 'app-dashboard-Generic',
  imports: [
    AvatarModule,
    HeaderDashboardComponent,
    AnimateOnScrollModule,
    CommonModule,
    NuestrasInstalacionesComponent,
    InicioComponent,
    ServiciosComponent,
    SobreNosotrosComponent,
    ContactoComponent,
  ],
  templateUrl: './dashboard.Generic.component.html',
  styleUrl: './dashboard.Generic.component.scss',
})
export class DashboardGenericComponent {
  //store
  // currentUser = inject(CurrentStore);
  //inputs
  rol = signal<string>('');
  datos = input<dashboardData>();
  header = signal<headerDasboardType>(
    headerDasboard('this.currentUser.role()')
  );
  urlConvocatoria = input<string>('');
}
