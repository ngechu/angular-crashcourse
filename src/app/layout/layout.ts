import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './layout.html',
  styles: [`
    .nav-link {
      margin: 0 10px;
      text-decoration: none;
      color: #333;
      font-weight: 500;
    }
    .nav-link:hover, .active {
      color: #1976d2;
    }
    .nav-link.active {
      border-bottom: 2px solid #1976d2;
    }
    header {
      padding: 1rem 2rem;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      margin-bottom: 2rem;
    }
    nav {
      display: flex;
      gap: 1rem;
    }
    main {
      padding: 0 2rem;
    }
  `]
})
export class LayoutComponent {
  title = 'Angular App';
}
