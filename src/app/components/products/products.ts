import { Component, OnInit, inject } from '@angular/core';
import { BaseService } from '../../services/base'; // Kapcsos zárójel kell!
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products implements OnInit {
  private base = inject(BaseService);
  products: any[] = [];

  ngOnInit(): void {
    this.base.getProducts().subscribe(
      (res) => this.products = res
    );
  }
}