import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../Shared/Services/product-service';
import { IProduct } from '../../Models/iproduct';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-Home',
  templateUrl: './Home.component.html',
  styleUrls: ['./Home.component.css'],
  standalone:false
})
export class HomeComponent implements OnInit {
  products$!: Observable<IProduct[]>;

  constructor(private productService: ProductService) { }

  ngOnInit() {
    this.products$ = this.productService.getAll();
  }
}
