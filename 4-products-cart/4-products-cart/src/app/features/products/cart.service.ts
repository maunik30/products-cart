import { Injectable, computed, effect, signal } from '@angular/core';

export interface CartLine {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
  qty: number;
}

type CartItem = Omit<CartLine, 'qty'>;

const KEY = 'webs-practice-cart';

/** One shared cart for the whole app (providedIn root = single instance). */
@Injectable({ providedIn: 'root' })
export class CartService {
  readonly lines = signal<CartLine[]>(this.read());
  readonly count = computed(() => this.lines().reduce((sum, l) => sum + l.qty, 0));
  readonly total = computed(() => this.lines().reduce((sum, l) => sum + l.price * l.qty, 0));

  constructor() {
    effect(() => {
      try {
        localStorage.setItem(KEY, JSON.stringify(this.lines()));
      } catch {
        /* storage not available */
      }
    });
  }

  qtyOf(id: number): number {
    return this.lines().find((l) => l.id === id)?.qty ?? 0;
  }

  add(item: CartItem): void {
    this.lines.update((list) =>
      list.some((l) => l.id === item.id)
        ? list.map((l) => (l.id === item.id ? { ...l, qty: l.qty + 1 } : l))
        : [...list, { id: item.id, title: item.title, price: item.price, thumbnail: item.thumbnail, qty: 1 }],
    );
  }

  increase(id: number): void {
    this.lines.update((list) => list.map((l) => (l.id === id ? { ...l, qty: l.qty + 1 } : l)));
  }

  decrease(id: number): void {
    this.lines.update((list) =>
      list.map((l) => (l.id === id ? { ...l, qty: l.qty - 1 } : l)).filter((l) => l.qty > 0),
    );
  }

  remove(id: number): void {
    this.lines.update((list) => list.filter((l) => l.id !== id));
  }

  clear(): void {
    this.lines.set([]);
  }

  private read(): CartLine[] {
    try {
      const raw = localStorage.getItem(KEY);
      return raw ? (JSON.parse(raw) as CartLine[]) : [];
    } catch {
      return [];
    }
  }
}
