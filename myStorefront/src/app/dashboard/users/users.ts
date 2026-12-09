import { Component, inject, OnInit } from '@angular/core';
import { UserService } from '../../core/services/user-service';
import { IUser } from '../../core/models/user.model';
import { ActivatedRoute } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-users',
  styleUrl: './users.css',
  templateUrl: './users.html',
})
export class Users implements OnInit{
  private _userService = inject(UserService);
  private _activeRoute= inject(ActivatedRoute);
  usersList!:IUser[];

  ngOnInit(): void {
  //  this._userService.getAllUsers().subscribe({
  //   next:(res)=> {
  //     this.usersList = res.data;
  //     console.log(res.data);
      
  //   },
  //   error:(err)=> console.log(err)
    
  //  })

  this.usersList = this._activeRoute.snapshot.data['users'].data;
  console.log(this.usersList);
  

  }

}
