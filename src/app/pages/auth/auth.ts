import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-auth',
  imports: [],
  templateUrl: './auth.html',
  styleUrl: './auth.css',
  styles: [`
  p {
    font-size: 2rem;
    color: red;
  }

  `]
})
export class Auth {

  title = signal('Auth Page');

}
