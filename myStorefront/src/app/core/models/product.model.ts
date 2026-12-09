export interface IProduct{
    _id:string;
    name:string;
    desc:string;
    price:number;
    slug:string;
    imgURL:string;
}

export interface IProductRes{
    message:string;
    data:IProduct;
}

export interface IProductsRes{
    message:string;
    data:IProduct[];
}

