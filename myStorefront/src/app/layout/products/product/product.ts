import { Component, Input } from '@angular/core';
import { IProduct } from '../../../core/models/product.model';
import { env } from '../../../../../environment/env';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-product',
  styleUrl: './product.css',
  templateUrl: './product.html',
})
export class Product {

  @Input() myProduct!:IProduct;
  staticURL = env.staticURL
}
