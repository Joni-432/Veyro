# Veyro

**Veyro** is a static demo storefront for everyday tech, home and style. Everything runs in the browser with demo data. No backend or real payments.

## Open the site

From this folder:

```bash
python3 -m http.server 8080
```

Then visit [http://localhost:8080](http://localhost:8080).

You can also open `index.html` directly, but a local server is more reliable for fonts and routing.

## Demo flows

- Search for `head` or `laptop`, then open a product.
- Add items to the cart, apply `WELCOME10`, and check out with demo payment or cash on delivery.
- The account area is signed in as Mia Novak. Track orders, wishlist, addresses and reviews.
- Open **Admin** from the footer or account login screen for the dashboard, products, orders, reports and audit log.

Cart, wishlist, orders and admin edits are saved in `localStorage`. Clear site data to reset the demo.
