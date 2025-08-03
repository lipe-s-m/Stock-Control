import { UserService } from './../../services/user.service';
import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CookieService } from 'ngx-cookie-service';
import { AuthRequest } from 'src/app/interfaces/user/Auth/AuthRequest';
import { signupUserRequest } from 'src/app/interfaces/user/signupUserRequest';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
})
export class HomeComponent {
  loginCardIsActive: boolean = true;

  constructor(
    private formBuilder: FormBuilder,
    private userService: UserService,
    private cookieService: CookieService
  ) {}

  loginForm = this.formBuilder.group({
    email: ['', Validators.required],
    password: ['', Validators.required],
  });
  signUpForm = this.formBuilder.group({
    name: ['', Validators.required],
    email: ['', Validators.required],
    password: ['', Validators.required],
  });

  onSubmitLoginForm() {
    if (this.loginForm.valid) {
      this.userService.authUser(this.loginForm.value as AuthRequest).subscribe({
        next: (response) => {
          if (response) {
            this.cookieService.set('USER_INFO', response?.token);
            this.loginForm.reset();
            this.signUpForm.reset();
          }
        },
      });
    }
  }

  onSubmitSignUpForm() {
    if (this.signUpForm.valid) {
      this.userService
        .signupUser(this.signUpForm.value as signupUserRequest)
        .subscribe({
          next: (response) => {
            if (response) {
              console.log('Usuário criado com Sucesso: ', response);
              this.signUpForm.reset();
              this.loginForm.reset();
              this.loginCardIsActive = true;
            }
          },
          error: (err) => {
            console.log(err);
          },
        });
    }
  }
}
