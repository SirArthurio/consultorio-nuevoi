import { CommonModule } from '@angular/common';
import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { ProgressSpinner } from 'primeng/progressspinner';

interface LoadingMessage {
  text: string;
  emoji: string;
}

@Component({
  selector: 'app-cargando',
  imports: [CommonModule, ProgressSpinner],
  templateUrl: './cargando.component.html',
  styleUrl: './cargando.component.scss',
})
export default class CargandoComponent {
  @Input() message: string = 'Cargando...';
  @Input() show: boolean = true;
  @Input() imageSrc?: string; // opcional: logo o imagen central
}
