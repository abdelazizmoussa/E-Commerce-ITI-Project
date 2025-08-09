
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RegisterService } from '../../../Shared/Services/register-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-Register',
  templateUrl: './Register.component.html',
  styleUrls: ['./Register.component.css'],
  standalone:false
})
export class RegisterComponent implements OnInit {
  registerForm!: FormGroup;
  submitted = false;
  registerError: string = '';
  registerSuccess: string = '';

  constructor(private fb: FormBuilder, private registerService: RegisterService, private router: Router) { }

  ngOnInit() {
    this.registerForm = this.fb.group({
      fullname: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required]],
      terms: [false, [Validators.requiredTrue]]
    }, { validators: this.passwordMatchValidator });
  }

  get f() { return this.registerForm.controls; }

  passwordMatchValidator(form: FormGroup) {
    return form.get('password')!.value === form.get('confirmPassword')!.value ? null : { mismatch: true };
  }

  onSubmit() {
    this.submitted = true;
    this.registerError = '';
    this.registerSuccess = '';
    if (this.registerForm.invalid) {
      return;
    }
    const { fullname, email, password } = this.registerForm.value;
    this.registerService.register({ fullname, email, password }).subscribe(
      res => {
        this.registerSuccess = 'Registration successful! Redirecting...';
        setTimeout(() => {
          this.router.navigate(['/']);
        }, 1200);
      },
      err => {
        this.registerError = 'Registration failed!';
      }
    );
  }
}
