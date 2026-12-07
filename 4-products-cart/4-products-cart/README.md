# Project 4: Products and cart

Angular 19 or newer. Product grid with search, category filter, sort. Shared cart with quantity, total and checkout. Cart is saved in localStorage.
API: DummyJSON `/products`.

## Run (clone and go)

Needs Node.js 20 or 22 (18.19.1 or newer also works).

```bash
npm install
npm start        # open http://localhost:4200
```

This folder is a complete Angular project (products-cart). `node_modules` is not included, `npm install` creates it.
Upload the extracted folder to GitHub as it is. `.gitignore` already skips `node_modules`, `dist` and `.angular`.
If `npm install` ever fails, make a fresh project with `ng new products-cart --style=css --ssr=false --routing=false`, then copy this `src` folder over the generated one (keep the generated `index.html`).

## Files
- `products.service.ts`: fetch products
- `products.component.ts` and `.html`: grid, filters, sort
- `cart.service.ts`: shared cart state (add, increase, decrease, remove, clear, total)
- `cart.component.ts` and `.html`: cart page

## Hindi me samjho
- `providedIn: 'root'` service: poori app me ek cart. Products page aur cart page dono wahi dekhte hain.
- `count` aur `total` computed: cart badalte hi apne aap update. `reduce((sum, l) => sum + l.price * l.qty, 0)` total nikalta hai.
- `add`: item cart me hai to `map` se qty +1, nahi to nayi line jodo.
- `decrease`: qty -1 phir `filter(l => l.qty > 0)`, zero par line hat jati.
- `categories` computed: `new Set(...)` se unique categories.
- `visible` computed: pehle filter (search + category), phir sort. `filter` nayi array deta hai, original nahi bigadta.
- `CurrencyPipe`: `{{ price | currency }}`. Standalone me `imports` me daalna padta hai.
- `@for ... track p.id`, `@empty`.
- Variation: 10% discount chahiye to `computed(() => total() * 0.9)`. Max qty limit chahiye to `increase` me `Math.min`.

## Practice
Next: wishlist, coupon code, price range slider.
