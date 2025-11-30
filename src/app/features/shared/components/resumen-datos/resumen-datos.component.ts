import { CommonModule } from '@angular/common';
import { Component, input } from '@angular/core';
import { receiveConfirmacion } from '@core/shared/types';

@Component({
  selector: 'app-resumen-datos',
  imports: [CommonModule],
  templateUrl: './resumen-datos.component.html',
  styleUrl: './resumen-datos.component.scss',
})
export class ResumenDatosComponent {
  lista = input<receiveConfirmacion<string>[]>();
}
