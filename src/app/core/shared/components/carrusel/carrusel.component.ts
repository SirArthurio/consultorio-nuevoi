import { CommonModule } from '@angular/common';
import { Component, input, Type } from '@angular/core';
import { ButtonModule } from 'primeng/button';

type receiveItemData = {
  id?: number;
  title?: string;
  description?: string;
  features?: string[];
  image?: string;
  category?: string;
};

@Component({
  selector: 'app-carrusel',
  imports: [CommonModule, ButtonModule],
  templateUrl: './carrusel.component.html',
  styleUrl: './carrusel.component.scss',
})
export class CarruselComponent {
  navigationArrows = input<boolean>(true);
  progressBar = input<boolean>(true);
  text = input<boolean>(true);
  items = input<receiveItemData[]>([]);
  component = input.required<Type<any>>();
  currentSlide = 0;
  slideWidth = 100;
  progressWidth = 0;
  autoplayInterval: any;
  isAutoplayActive = true;

  ngOnInit() {
    console.log(this.items());
    this.startAutoplay();
    this.updateProgress();
  }

  ngOnDestroy() {
    this.stopAutoplay();
  }

  startAutoplay() {
    if (this.isAutoplayActive) {
      this.autoplayInterval = setInterval(() => {
        this.nextSlide();
      }, 5000);
    }
  }

  stopAutoplay() {
    if (this.autoplayInterval) {
      clearInterval(this.autoplayInterval);
    }
  }

  nextSlide() {
    this.currentSlide = (this.currentSlide + 1) % this.items().length;
    this.updateProgress();
  }

  previousSlide() {
    this.currentSlide =
      this.currentSlide === 0 ? this.items().length - 1 : this.currentSlide - 1;
    this.updateProgress();
  }

  goToSlide(index: number) {
    this.currentSlide = index;
    this.updateProgress();
    this.stopAutoplay();
    setTimeout(() => this.startAutoplay(), 1000);
  }

  updateProgress() {
    this.progressWidth = ((this.currentSlide + 1) / this.items().length) * 100;
  }

  pauseAutoplay() {
    this.stopAutoplay();
  }

  resumeAutoplay() {
    this.startAutoplay();
  }
}
