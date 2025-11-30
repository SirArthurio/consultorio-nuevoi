import { Component, signal } from '@angular/core';
import { examenesList } from '../const/examenes.const';
import { AvatarModule } from 'primeng/avatar';
import { ButtonModule } from 'primeng/button';
import { Dialog } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { CardModule } from 'primeng/card';
import { CommonModule } from '@angular/common';
import { VerificacionExistePacienteComponent } from '../components/verificacion-existe-pasciente/verificacion-existe-pasciente.component';

@Component({
  selector: 'app-realizar-examen',
  imports: [
    Dialog,
    ButtonModule,
    InputTextModule,
    AvatarModule,
    CardModule,
    CommonModule,
    VerificacionExistePacienteComponent,
  ],
  templateUrl: './realizar-examen.component.html',
  styleUrl: './realizar-examen.component.scss',
})
export default class RealizarExamenComponent {
  Examenes = examenesList;
  visible = signal<boolean>(false);

  showDialog() {
    this.visible.set(true);
  }
}
