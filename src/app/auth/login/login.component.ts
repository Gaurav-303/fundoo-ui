import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  Validators
} from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule
  ],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  loginForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,   
    private router: Router              
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }
  login() {
    if (this.loginForm.invalid) {
      return;
    }

    this.authService.login(this.loginForm.value).subscribe({
      next: (res: any) => {
        console.log('LOGIN RESPONSE 👉', res);

        // 🔥 Extract token correctly
        const token =
          res?.token ||
          res?.data?.token ||
          res?.result?.token;

        if (token) {
          // 🔥 SAVE TOKEN (THIS WAS MISSING)
          this.authService.saveToken(token);

          // 🔥 GO TO DASHBOARD
          this.router.navigate(['/dashboard']);
        } else {
          console.error('Token not found in response');
        }
      },
      error: (err) => {
        console.error('Login failed', err);
      }
    });
  }


  loginWithGoogle() {
    console.log('Google login clicked');
  }
}
