import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({
  selector: '[autoResize]'
})
export class AutoResizeDirective {
  constructor(private el: ElementRef) {}

  ngOnInit() {
    this.adjust();
  }

  @HostListener('input')
  @HostListener('cut')
  @HostListener('paste')
  @HostListener('change')
  onInput() {
    this.adjust();
  }

  private adjust() {
    const textarea = this.el.nativeElement;
    textarea.style.height = 'auto';
    textarea.style.height = `${textarea.scrollHeight + 2}px`;
    const maxHeight = 300; 
    if (textarea.scrollHeight > maxHeight) {
      textarea.style.overflowY = 'auto';
      textarea.style.height = `${maxHeight}px`;
    } else {
      textarea.style.overflowY = 'hidden';
    }
  }
}