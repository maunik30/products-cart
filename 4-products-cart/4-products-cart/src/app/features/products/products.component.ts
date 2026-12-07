import { CurrencyPipe } from '@angular/common';
import { Component, OnInit, computed, inject, signal } from '@angular/core';

import { errorMessage } from '../../core/error.util';
import { CartService } from './cart.service';
import { Product } from './product.model';
import { ProductsService } from './products.service';

type SortKey = 'default' | 'price-asc' | 'price-desc' | 'rating';

@Component({
  selector: 'app-products',
  imports: [CurrencyPipe],
  templateUrl: './products.component.html',
})
export class ProductsComponent implements OnInit {
  private service = inject(ProductsService);
  readonly cart = inject(CartService);

  products = signal<Product[]>([]);
  loading = signal(true);
  error = signal('');
  search = signal('');
  category = signal(''); // '' = all
  sort = signal<SortKey>('default');

  categories = computed(() => [...new Set(this.products().map((p) => p.category))].sort());

  visible = computed(() => {
    const q = this.search().trim().toLowerCase();
    const cat = this.category();
    const list = this.products().filter(
      (p) => (!cat || p.category === cat) && (!q || p.title.toLowerCase().includes(q)),
    );
    // list is already a new array (filter), so sorting it does not touch the original
    switch (this.sort()) {
      case 'price-asc':
        return list.sort((a, b) => a.price - b.price);
      case 'price-desc':
        return list.sort((a, b) => b.price - a.price);
      case 'rating':
        return list.sort((a, b) => b.rating - a.rating);
      default:
        return list;
    }
  });

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading.set(true);
    this.error.set('');
    this.service.getAll().subscribe({
      next: (list) => {
        this.products.set(list);
        this.loading.set(false);
      },
      error: (e) => {
        this.error.set(errorMessage(e, 'Could not load products.'));
        this.loading.set(false);
      },
    });
  }

  setSort(value: string): void {
    this.sort.set(value as SortKey);
  }
}
