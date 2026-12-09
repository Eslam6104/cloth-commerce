import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { env } from '../../../../environment/env';
import { IRes } from '../models/response.model';
import { IUser } from '../models/user.model';
import { AuthService } from './auth-service';

@Service()
export class UserService {

    private _http= inject(HttpClient);
    private _authService = inject(AuthService);
    private _apiURL = env.apiURL + 'user';

    getAllUsers(){
        // const token = this._authService.getTokenAfterCheck();

        // if(token){
        //     const headers = new HttpHeaders({
        //         Authorization :`Bearer ${token}`
        //     })
        // return this._http.get<IRes<IUser[]>>(this._apiURL,{headers});
        // }
        // return null
         return this._http.get<IRes<IUser[]>>(this._apiURL);
    }
}
