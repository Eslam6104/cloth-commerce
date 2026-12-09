import { inject, Service } from '@angular/core';
import { env } from '../../../../environment/env';
import { HttpClient } from '@angular/common/http';
import { IDecodedToken, ILoginData } from '../models/auth.model';
import { IRes } from '../models/response.model';
import { BehaviorSubject, tap } from 'rxjs';
import { jwtDecode } from 'jwt-decode';
import { Router } from '@angular/router';

@Service()
export class AuthService {
    private loginData = new BehaviorSubject<IDecodedToken | null>(null);
    private _apiURL = env.apiURL + 'auth/login';
    private _http= inject(HttpClient);
    private _router= inject(Router);

    getTokenAfterCheck(){

          const token = this.getToken();
        if(token){
            const decoded = this.decodeToken(token);
            if(decoded){
                if(decoded.exp * 1000 > Date.now()){
              return token
                }
            }
        }
        return null;
    }

    checkIfLogedIn(){
        const token = this.getToken();
        if(token){
            const decoded = this.decodeToken(token);
            if(decoded){
                console.log(decoded.exp, Date.now());
                
                if(decoded.exp * 1000 > Date.now()){
                this.loginData.next(decoded);
                }
            }
        }

    }

        checkIfLogedInWithRole(role:string){
        const token = this.getToken();
        if(token){
            const decoded = this.decodeToken(token);
            if(decoded){
                console.log(decoded.exp, Date.now());
                
                if(decoded.exp * 1000 > Date.now()){
                    if(role === decoded.role){
                        return true
                    }
               
                }
            }
        }
        return false;

    }

    getUserData(){
        return this.loginData.asObservable();
    }
    logout(){
this.deleteToken();
this.loginData.next(null);
    }
    private setLoginData(data:IDecodedToken | null){
        this.loginData.next(data);
    }
    login(loginData:ILoginData){
        return this._http.post<IRes<string>>(this._apiURL, loginData).pipe(tap((res)=>{
            const token = res.data;
            this.storeToken(token);
            const decoded = this.decodeToken(token)
            if(decoded){
                this.setLoginData(decoded);
                if(decoded.role == 'admin'){
                    this._router.navigate(['/dashboard']);
                }else{
                    this._router.navigate(['/'])
                }

            }

        }));
    }

    private tokenKey = 'token';

    private storeToken(token:string){
        localStorage.setItem(this.tokenKey,token)
    }

    private deleteToken(){
        localStorage.removeItem(this.tokenKey);
    }

    private getToken(){
        return localStorage.getItem(this.tokenKey);
    }

    private decodeToken(token:string):IDecodedToken| null{
      try
      {
        const decoded = jwtDecode<IDecodedToken>(token);
            return decoded;
    }
    catch(err){
        console.log(err);
        return null;
    }

    }
}
