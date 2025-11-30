import { Component } from '@angular/core';
import { CardTextDownComponent } from '@core/shared/components/card/card-text-down/card-text-down.component';
import { InicioImg } from '@core/shared/constants/inicioImg.constant';
import { CarruselComponent } from '@core/shared/components/carrusel/carrusel.component';

@Component({
  selector: 'app-nuestras-instalaciones',
  imports: [CarruselComponent],
  templateUrl: './nuestras-instalaciones.component.html',
  styleUrl: './nuestras-instalaciones.component.scss',
})
export class NuestrasInstalacionesComponent {
  SlideImg = InicioImg;
  cardTextDownComponent = CardTextDownComponent;
}
