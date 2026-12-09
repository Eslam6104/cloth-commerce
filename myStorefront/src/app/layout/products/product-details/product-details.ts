import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { ProductService } from '../../../core/services/product-service';
import { ActivatedRoute } from '@angular/router';
import { IProduct } from '../../../core/models/product.model';
import { env } from '../../../../../environment/env';
import { Product } from '../product/product';

@Component({
  imports: [Product],
  selector: 'app-product-details',
  styleUrl: './product-details.css',
  templateUrl: './product-details.html',
})
export class ProductDetails implements OnInit{
  
  private _productService = inject(ProductService);
  private _activeRoute = inject(ActivatedRoute);
  private _slug!:string;
  private _cdr = inject(ChangeDetectorRef);
  myProduct!:IProduct;
  relatedProducts!:IProduct[];

  staticURL = env.staticURL;
  ngOnInit(): void {
//     const slug = this._activeRoute.snapshot.paramMap.get('slug');

  
//     //this._activeRoute.snapshot.params['slug'];
//     //this._activeRoute.snapshot.paramMap.get('slug');
//     if(slug){
//    this._productService.getProductBySlug(slug).subscribe({
//     next:(res)=>{
//       this.myProduct = res.data;
//       this._cdr.detectChanges();
//       console.log(this.myProduct);
      
//     },
//     error:(err)=>{
// console.log(err);

//     }
//    });

//    this._productService.getRelatedProducts(slug).subscribe({
//     next:(res)=> {
//       this.relatedProducts = res.data;
//       this._cdr.detectChanges();

//     },
//     error:(err)=> console.log(err)
//    })
//     }

this._activeRoute.paramMap.subscribe(route=>{
const slug =  route.get('slug');

 if(slug){
   this._productService.getProductBySlug(slug).subscribe({
    next:(res)=>{
      this.myProduct = res.data;
      this._cdr.detectChanges();
      console.log(this.myProduct);
      
    },
    error:(err)=>{
console.log(err);

    }
   });

   this._productService.getRelatedProducts(slug).subscribe({
    next:(res)=> {
      this.relatedProducts = res.data;
      this._cdr.detectChanges();

    },
    error:(err)=> console.log(err)
   })
  }
})



  }

}
