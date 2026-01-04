import { Directive, ElementRef, inject, input } from '@angular/core';

@Directive({
  selector: 'a[appSafeLink]',
  standalone: true,
  host: {
    '(click)': 'onConfirmAnchor($event)',
  },
})
export class SafeLinkDirective {
  queryPram = input('myapp', { alias: 'appSafeLink' });
  private hostEl = inject<ElementRef<HTMLAnchorElement>>(ElementRef);
  constructor() {}
  onConfirmAnchor(event: MouseEvent) {
    const wantsToLeave = window.confirm('Do you want to leave the App');
    if (wantsToLeave) {
      const address = (event.target as HTMLAnchorElement).href;
      (event.target as HTMLAnchorElement).href =
        address + '?' + this.queryPram();
      return;
    } else {
      event.preventDefault();
    }
  }
}
