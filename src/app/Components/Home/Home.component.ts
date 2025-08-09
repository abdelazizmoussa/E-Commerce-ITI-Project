import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../Shared/Services/product-service';
import { IProduct } from '../../Models/iproduct';

@Component({
  selector: 'app-Home',
  templateUrl: './Home.component.html',
  styleUrls: ['./Home.component.css'],
  standalone:false
})
export class HomeComponent implements OnInit {
  products: IProduct[] = [];

  constructor(private productService: ProductService) { }

  ngOnInit() {
    this.productService.getAll().subscribe(
      (data) => {
        this.products = data.slice(0, 4); // عرض أول 4 منتجات فقط
      },
      (err) => {
        this.products = [];
      }
    );
  }
}
