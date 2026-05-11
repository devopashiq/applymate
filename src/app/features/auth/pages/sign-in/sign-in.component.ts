import { Component } from '@angular/core';

@Component({
  selector: 'app-sign-in',
  imports: [],
  templateUrl: './sign-in.component.html',
  styleUrl: './sign-in.component.scss',
})
export class SignInComponent {
  showPassword: boolean = false;
  haveAccount: boolean = false;

  handleSignIn() {
  

    localStorage.setItem('isAuthenticated', 'true');
  }
}
