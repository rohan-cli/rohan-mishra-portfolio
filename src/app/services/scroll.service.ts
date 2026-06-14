import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ScrollService {
  private _active = new BehaviorSubject<string>('hero');
  activeSection$ = this._active.asObservable();

  private observer!: IntersectionObserver;

  init(sectionIds: string[]): void {
    this.observer?.disconnect();
    const options: IntersectionObserverInit = {
      rootMargin: '-40% 0px -55% 0px',
      threshold: 0,
    };
    this.observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          this._active.next(entry.target.id);
        }
      }
    }, options);

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) this.observer.observe(el);
    });
  }

  destroy(): void {
    this.observer?.disconnect();
  }
}
