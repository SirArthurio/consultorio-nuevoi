import { Component, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { introduccion } from '@assets/video';

@Component({
  selector: 'app-inicio',
  imports: [],
  templateUrl: './inicio.component.html',
  styleUrl: './inicio.component.scss',
})
export class InicioComponent implements AfterViewInit {
  intro = introduccion;

  @ViewChild('introVideo') introVideo!: ElementRef<HTMLVideoElement>;

  ngAfterViewInit() {
    const video = this.introVideo.nativeElement;
    video.muted = true;
    video.play().catch((err) => console.warn('Autoplay bloqueado:', err));

    video.addEventListener('click', () => {
      if (video.muted) {
        video.muted = false;
        video.play();
      }
    });
  }
}
