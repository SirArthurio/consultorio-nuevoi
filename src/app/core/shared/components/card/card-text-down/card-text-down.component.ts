import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
interface itemData {
  image: string;
  title: string;
  description: string;
  url?: string;
}
@Component({
  selector: 'app-card-text-down',
  imports: [RouterLink],
  templateUrl: './card-text-down.component.html',
  styleUrl: './card-text-down.component.css',
})
export class CardTextDownComponent {
  item = input<itemData>();
  text = input<boolean>(true);
  ngOnInit(): void {
    console.log('aca: ', this.item());
  }
}
