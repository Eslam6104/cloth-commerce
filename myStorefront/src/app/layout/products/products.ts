import { ChangeDetectorRef, Component, inject, OnDestroy, OnInit } from '@angular/core';
import { ProductService } from '../../core/services/product-service';
import { IProduct } from '../../core/models/product.model';
import { Product } from './product/product';
import { Subscription } from 'rxjs';

@Component({
  imports: [Product],
  selector: 'app-products',
  styleUrl: './products.css',
  templateUrl: './products.html',
})
export class Products implements OnInit,OnDestroy{


  private _productService = inject(ProductService);
  private _cdr = inject(ChangeDetectorRef);
  private subscriptions= new Subscription();
  products!:IProduct[];
   
  ngOnInit(): void {
   const getProductsSub = this._productService.getAllProducts().subscribe({
      next:(res)=> {
        this.products = res.data
        this._cdr.detectChanges();

      },
      error:(err)=> console.log(err)
    })
    this.subscriptions.add(getProductsSub);
  }

    ngOnDestroy(): void {
   console.log('bye');
   this.subscriptions.unsubscribe();
  }
 
}
