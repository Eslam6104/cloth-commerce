export interface ILoginData{
    email:string;
    password:string;
}

export interface IDecodedToken{
    _id:string;
    name:string;
    role:string;
    exp:number;
}