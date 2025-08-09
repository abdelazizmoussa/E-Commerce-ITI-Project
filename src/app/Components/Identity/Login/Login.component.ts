
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { LoginService } from '../../../Shared/Services/login-service';
import { Router } from '@angular/router';

import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-Login',
  standalone:false,
  templateUrl: './Login.component.html',
  styleUrls: ['./Login.component.css'],
})
export class LoginComponent implements OnInit {
  loginForm!: FormGroup;
  submitted = false;

  loginError: string = '';

  constructor(private fb: FormBuilder, private loginService: LoginService, private router: Router) { }

  ngOnInit() {
    this.loginForm = this.fb.group({
      username: ['', [Validators.required]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  get f() { return this.loginForm.controls; }

  onSubmit() {
    this.submitted = true;
    this.loginError = '';
    if (this.loginForm.invalid) {
      return;
    }
    const { username, password } = this.loginForm.value;
    this.loginService.login(username, password).subscribe(users => {
      if (users && users.length > 0) {
        this.loginError = '';
        // إشعار مؤقت ثم إعادة توجيه
        this.loginError = 'تم تسجيل الدخول بنجاح!';
        setTimeout(() => {
          this.router.navigate(['/']);
        }, 1200);
      } else {
        this.loginError = 'اسم المستخدم أو كلمة المرور غير صحيحة';
      }
    }, err => {
      this.loginError = 'حدث خطأ أثناء الاتصال بالخادم';
    });
  }
}
