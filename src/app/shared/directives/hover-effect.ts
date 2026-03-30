import { Directive, HostBinding, HostListener } from '@angular/core';

@Directive({
  selector: '[appHoverEffect]',
  standalone: true,
})
export class HoverEffectDirective {
  @HostBinding('style.transform') transform = 'scale(1)';
  @HostBinding('style.transition') transition = '0.2s';

  @HostListener('mouseenter')
  onMouseEnter() {
    this.transform = 'scale(1.2)';
  }

  @HostListener('mouseleave')
  onMouseLeave() {
    this.transform = 'scale(1)';
  }
}
