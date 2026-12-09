import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import {env} from '../../../../environment/env'
import { IProduct, IProductsRes } from '../models/product.model';
import { IRes } from '../models/response.model';

@Service()
export class ProductService {
    private _http = inject(HttpClient);
    private _apiURL = env.apiURL + 'product';

    getAllProducts(){
      return  this._http.get<IProductsRes>(this._apiURL);
       // this._http.get<IRes<IProduct[]>>(this._apiURL)
    }

    getProductBySlug(slug:string){
        return this._http.get<IRes<IProduct>>(this._apiURL + `/${slug}`);
    }

    getRelatedProducts(slug:string){
        return this._http.get<IRes<IProduct[]>>(this._apiURL + `/related/${slug}`);

    }

}
