import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { SKILLS, TECH_STACK } from '../../constants';
import { RevealDirective } from '../../directives/reveal.directive';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule, RevealDirective],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.scss',
})
export class SkillsComponent implements OnInit, OnDestroy {
  barsVisible = false;
  private io!: IntersectionObserver;

  skills = SKILLS;
  techs = TECH_STACK;

  ngOnInit(): void {
    // Trigger bar animation when section enters viewport
    setTimeout(() => {
      const section = document.getElementById('skills');
      if (!section) return;
      this.io = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            this.barsVisible = true;
            this.io.disconnect();
          }
        },
        { threshold: 0.25 }
      );
      this.io.observe(section);
    }, 0);
  }

  ngOnDestroy(): void {
    this.io?.disconnect();
  }
}
