import { Component, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { AuthService } from '../../core/services/auth-service';

@Component({
  imports: [FormsModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
private _authService = inject(AuthService);

  onSubmit(loginForm:NgForm){
    console.log(loginForm.value);
    this._authService.login(loginForm.value).subscribe({
      next:(res)=>{


      },
      error:(err)=>{
        console.log(err);
        
      }
    })

  }
}
