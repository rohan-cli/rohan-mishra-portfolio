import { Component, OnDestroy, OnInit } from '@angular/core';
import { AboutComponent } from './components/about/about.component';
import { ContactComponent } from './components/contact/contact.component';
import { HeroComponent } from './components/hero/hero.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { ProjectsComponent } from './components/projects/projects.component';
import { SkillsComponent } from './components/skills/skills.component';
import { APP_SECTIONS } from './constants';
import { ScrollService } from './services/scroll.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    NavbarComponent,
    HeroComponent,
    AboutComponent,
    SkillsComponent,
    ProjectsComponent,
    ContactComponent,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent implements OnInit, OnDestroy {
  private readonly SECTIONS = APP_SECTIONS;

  constructor(private scroll: ScrollService) {}

  ngOnInit(): void {
    // Wait one tick for DOM to render
    setTimeout(() => this.scroll.init(this.SECTIONS), 0);

    // Move orb on mousemove for subtle parallax
    document.addEventListener('mousemove', this.onMouse);
  }

  private onMouse = (e: MouseEvent): void => {
    const x = ((e.clientX / window.innerWidth) * 100).toFixed(1);
    const y = ((e.clientY / window.innerHeight) * 100).toFixed(1);
    document.body.style.setProperty('--orb-x', `${x}%`);
    document.body.style.setProperty('--orb-y', `${y}%`);
  };

  ngOnDestroy(): void {
    this.scroll.destroy();
    document.removeEventListener('mousemove', this.onMouse);
  }
}
