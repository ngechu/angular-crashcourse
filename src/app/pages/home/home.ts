import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Greeting } from '../../components/greeting/greeting';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, Greeting],
  templateUrl: './home.html',
  styles: [`
    .hero {
      text-align: center;
      padding: 4rem 2rem;
      background-color: #f5f5f5;
      border-radius: 8px;
      margin-bottom: 2rem;
    }
    .hero h1 {
      font-size: 2.5rem;
      margin-bottom: 1rem;
      color: #1976d2;
    }
    .hero p {
      font-size: 1.2rem;
      color: #555;
      max-width: 800px;
      margin: 0 auto 2rem;
    }
    .cta-button {
      display: inline-block;
      padding: 0.8rem 2rem;
      background-color: #1976d2;
      color: white;
      text-decoration: none;
      border-radius: 4px;
      font-weight: 500;
      transition: background-color 0.3s;
    }
    .cta-button:hover {
      background-color: #1565c0;
    }
  `]
})
export class HomeComponent {
  title = 'Hello, commerceApp';
  description = 'Discover amazing products and services tailored just for you. Join thousands of satisfied customers today!';

  message(values: any) {
    console.log(values.target.value);
  }

}
