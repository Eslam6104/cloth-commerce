import { Component, inject, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../core/services/auth-service';

@Component({
  imports: [RouterLink,RouterLinkActive],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header implements OnInit{

  name=''
  ngOnInit(): void {
    this._authService.getUserData().subscribe(data=>{
      if(data){
        this.name = data.name
      }else{
        this.name = '';
      }
    })
  }
  private _authService = inject(AuthService);

 logout(){
  this._authService.logout();
 }

}
