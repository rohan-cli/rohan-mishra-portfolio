import { CommonModule } from '@angular/common';
import { Component, HostListener, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { NAV_LINKS } from '../../constants';
import { ScrollService } from '../../services/scroll.service';
import { LinkButtonComponent } from '../controls/link-button/link-button.component';

const SCROLL_THRESHOLD = 50;

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, LinkButtonComponent],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
})
export class NavbarComponent implements OnInit, OnDestroy {
  isScrolled = false;
  menuOpen = false;
  activeSection = 'hero';

  navLinks = NAV_LINKS;

  private sub!: Subscription;

  constructor(private scroll: ScrollService) {}

  ngOnInit(): void {
    this.sub = this.scroll.activeSection$.subscribe(
      (s) => (this.activeSection = s)
    );
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }

  @HostListener('window:scroll')
  onScroll(): void {
    this.isScrolled = window.scrollY > SCROLL_THRESHOLD;
  }

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }
  closeMenu(): void {
    this.menuOpen = false;
  }
}
