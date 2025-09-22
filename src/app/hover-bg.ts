import { Directive, ElementRef, HostListener, Input, OnChanges, SimpleChanges } from '@angular/core';

@Directive({
  selector: '[appHoverBg]',
})
export class HoverBgDirective implements OnChanges {

  @Input() hoverColor: string = 'gray';
  @Input() defaultColor: string = 'white';

  constructor(private el: ElementRef) {
    this.el.nativeElement.style.backgroundColor = this.defaultColor;
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['defaultColor']) {
      this.el.nativeElement.style.backgroundColor = this.defaultColor;
    }
  }

  @HostListener('mouseenter') onMouseEnter() {
    this.el.nativeElement.style.backgroundColor = this.hoverColor;
  }

  @HostListener('mouseleave') onMouseLeave() {
    this.el.nativeElement.style.backgroundColor = this.defaultColor;
  }
}
