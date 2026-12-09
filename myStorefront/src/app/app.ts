import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AuthService } from './core/services/auth-service';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App implements OnInit{
  ngOnInit(): void {
    this._authService.checkIfLogedIn();
  }
  protected readonly title = signal('myStore');
  private _authService = inject(AuthService);
}
