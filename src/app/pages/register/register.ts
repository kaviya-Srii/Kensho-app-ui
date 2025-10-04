import { Component, inject } from '@angular/core';
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { AuthService, UserCredentials } from '../../services/auth';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink
  ],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {
  private authService = inject(AuthService);
  private fb = inject(FormBuilder);
  private router = inject(Router);
  errorMessage: string = '';
  successMessage: string = '';

  registerForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });

  onSubmit(): void {
    this.errorMessage = '';
    this.successMessage = '';

    if (this.registerForm.valid) {
      const credentials = this.registerForm.value as UserCredentials;

      this.authService.register(credentials).subscribe({
        next: (response) => {
          console.log('Registration successful', response);
          this.successMessage = response.message + ' Redirecting to login...';
          this.registerForm.reset();
          // Redirect to the login page after 2 seconds to show the success message
          // setTimeout(() => {
          //   this.router.navigate(['/login']);
          // }, 3000);
        },
        error: (err) => {
          this.errorMessage = err.error.message || 'An unknown error occurred. Please try again.';
          console.error('Registration error', err);
        }
      });
    }
  }
}
