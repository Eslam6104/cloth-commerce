import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ICanDeactivate } from '../../core/models/canDeactivate.model';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-signup',
  styleUrl: './signup.css',
  templateUrl: './signup.html',
})
export class Signup implements ICanDeactivate {
  signupForm = new FormGroup({
    username: new FormControl(''),
    email: new FormControl(''),
    password: new FormControl('')
  })
  canDeactivate (){
    if(this.signupForm.dirty){
      return confirm('are you sure you want leave without saving?')
    }
    return true;
  };

  onSubmit(){

  }
}
