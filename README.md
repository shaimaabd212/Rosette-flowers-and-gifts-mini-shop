<div align="center">

<img src="assets/images/logo.svg" alt="Rosette logo: a gift box tied with a flower" width="130">

# Rosette | روزيت

**Fresh flowers, wrapped gifts**<br>
زهور نضرة، وهدايا مغلّفة

[Pages](#pages) &nbsp;|&nbsp; [Team](#team-and-task-division) &nbsp;|&nbsp; [Getting started](#getting-started) &nbsp;|&nbsp; [Features](#features) &nbsp;|&nbsp; [API](#api)

</div>

Rosette is a complete online shop for flowers, bouquets and gift items, built with plain HTML, CSS and JavaScript. It has two parts that share one API:

- **Customer portal** (`/shop`): browse and search products, register and log in, manage a cart, check out and view past orders.
- **Admin dashboard** (`/admin`): view shop statistics, and manage products, categories, orders and customers.

A product added in the dashboard appears in the shop, and an order placed in the shop appears in the dashboard.

This is a group project for the Front-End Development course.

## Pages

| Home, English | Home, Arabic |
| :---: | :---: |
| <img src="assets/images/screenshots/home-english.jpg" alt="Home page in English"> | <img src="assets/images/screenshots/home-arabic.jpg" alt="Home page in Arabic"> |

| Shop, Arabic | Admin dashboard, English |
| :---: | :---: |
| <img src="assets/images/screenshots/shop-arabic.jpg" alt="Product list in Arabic"> | <img src="assets/images/screenshots/dashboard-english.jpg" alt="Admin dashboard in English"> |

The products, orders and numbers in the last two pictures are sample data.

## Contents

- [Pages](#pages)
- [Team and task division](#team-and-task-division)
- [Technologies](#technologies)
- [Folder structure](#folder-structure)
- [Getting started](#getting-started)
- [Features](#features)
- [API](#api)
- [Visual identity](#visual-identity)
- [Photo credits](#photo-credits)
- [Project rules](#project-rules)
- [Git workflow](#git-workflow)
- [Testing](#testing)
- [Progress](#progress)

## Team and task division

The whole team builds Module M0 first. After that, each module has one owner.

| Member | Modules | Pages and files |
| --- | --- | --- |
| **All members** | M0 Foundation | `shared/*`, shared header and layout in `shop.css` and `admin.css` |
| **Yasmina** | Root index, S1 Catalogue, A1 Dashboard | `index.html`, `shop/index.html`, `shop/product.html` (product display), `admin/login.html` (provided), `admin/index.html`, admin header and logout |
| **Shaima** | S2 Accounts, S3 Cart, S4 Checkout and orders | `shop/login.html` (provided), `shop/register.html`, header login state, `shop/cart.html`, "Add to cart" on `shop/product.html`, header cart count, `shop/checkout.html`, `shop/orders.html` |
| **Shora** | A2 Products, A3 Categories and customers, A4 Orders | `admin/products.html`, `admin/product-form.html`, `admin/categories.html`, `admin/customers.html`, `admin/orders.html`, `admin/order.html` |

Each page owner also owns the JavaScript file with the same name. `shop/product.html` and `shop/js/product.js` are shared: Yasmina builds the product display, and Shaima adds the quantity selector and the "Add to cart" button.

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript
- Google Fonts and free SVG icons
- The course Shop API

No frameworks or libraries are used.

## Folder structure

The structure comes from the course starter template. Folders must not be renamed or moved.

```text
.
├── README.md
├── index.html                  # Links to shop and admin (Yasmina)
├── assets/
│   └── images/                 # Logo, icons, banners
├── shared/                     # Used by both apps (all members)
│   ├── css/
│   │   └── base.css            # Colours, buttons, forms
│   └── js/
│       ├── config.js           # API_BASE for our group
│       ├── api.js              # api(), auth, page guards
│       ├── ui.js               # $, formatPrice, messages
│       └── i18n.js             # Arabic and English
├── shop/                       # Customer portal
│   ├── index.html              # Product list (Yasmina)
│   ├── product.html            # One product (Yasmina, cart part: Shaima)
│   ├── cart.html               # Shaima
│   ├── checkout.html           # Shaima
│   ├── orders.html             # My orders (Shaima)
│   ├── login.html              # Provided by the starter
│   ├── register.html           # Shaima
│   ├── css/
│   │   └── shop.css
│   └── js/                     # One file per page
│       ├── header.js           # Login state in the header (Shaima)
│       ├── index.js
│       ├── product.js
│       ├── cart.js
│       ├── checkout.js
│       ├── orders.js
│       ├── login.js
│       └── register.js
└── admin/                      # Admin dashboard
    ├── login.html              # Provided by the starter
    ├── index.html              # Statistics (Yasmina)
    ├── products.html           # Product table (Shora)
    ├── product-form.html       # Create and edit (Shora)
    ├── categories.html         # Shora
    ├── orders.html             # All orders (Shora)
    ├── order.html              # One order and its status (Shora)
    ├── customers.html          # Shora
    ├── css/
    │   └── admin.css
    └── js/                     # One file per page
        ├── login.js
        ├── index.js
        ├── products.js
        ├── product-form.js
        ├── categories.js
        ├── orders.js
        ├── order.js
        └── customers.js
```

Every page loads `i18n.js` in its `<head>`. At the end of the page, scripts load in this order: `config.js`, `api.js`, `ui.js`, then the page's own file. Shop pages load `header.js` before their own file.

## Getting started

1. Clone this repository and open the folder in Visual Studio Code.
2. In `shared/js/config.js`, check that the API address uses our group, `group2`:

   ```js
   const API_BASE = "https://shop-api-8jyx.onrender.com/api/group2";
   ```

3. Open the [API documentation](https://shop-api-8jyx.onrender.com/docs/api) and wait for it to load. The server sleeps after about 15 quiet minutes, so the first request can take up to a minute.
4. Open these pages in Google Chrome:
   - Shop: `shop/index.html`
   - Dashboard: `admin/login.html`

### Demo accounts

The course provides these accounts for testing.

| Role | Email | Password |
| --- | --- | --- |
| Customer | `demo@shop.test` | `password` |
| Admin | `admin@shop.test` | `password` |

New customers can also register in the shop. Admin accounts cannot be registered.

## Features

These are the required features. See [Progress](#progress) for what is finished.

### Customer portal

- **Catalogue (S1):** product cards, search, category filter, sorting, pagination and a product page.
- **Accounts (S2):** registration, login, logout, and the login state in the header.
- **Cart (S3):** add products, change quantities, remove items, empty the cart, and a live cart count.
- **Checkout and orders (S4):** order summary, shipping address, order confirmation and order history with status.

### Admin dashboard

- **Dashboard (A1):** revenue, orders, customers and products, plus orders by status, low-stock products and the five most recent orders. Only admins can enter.
- **Products (A2):** searchable product table, one form to create and edit, and delete with confirmation.
- **Categories and customers (A3):** add, rename and delete categories, and view customers.
- **Orders (A4):** filter orders by status, view order details and change the status.

## API

All paths start with `https://shop-api-8jyx.onrender.com/api/{group}`.

| Module | Main endpoints |
| --- | --- |
| S1 Catalogue | `GET /categories`, `GET /products`, `GET /products/{id}` |
| S2 Accounts | `POST /auth/register`, `POST /auth/login`, `GET /auth/me`, `POST /auth/logout` |
| S3 Cart | `GET /cart`, `POST /cart`, `PATCH /cart/{productId}`, `DELETE /cart/{productId}`, `DELETE /cart` |
| S4 Checkout and orders | `GET /cart`, `POST /orders`, `GET /orders`, `GET /orders/{id}` |
| A1 Dashboard | `POST /auth/login`, `GET /admin/stats`, `POST /auth/logout` |
| A2 Products | `GET /products`, `GET /products/{id}`, `GET /categories`, `POST /products`, `PUT /products/{id}`, `DELETE /products/{id}` |
| A3 Categories and customers | `GET /categories`, `POST /categories`, `PUT /categories/{id}`, `DELETE /categories/{id}`, `GET /admin/customers` |
| A4 Orders | `GET /admin/orders`, `GET /admin/orders/{id}`, `PATCH /admin/orders/{id}` |

## Visual identity

The team agreed on a soft floral palette of blush pink, leaf green and cream. The values below are the current proposal, set as design tokens in `shared/css/base.css`.

| Token | Colour | Use |
| --- | --- | --- |
| `--color-bg` | `#FBF6EE` | Page background |
| `--color-blush` | `#F6D5D9` | Shop header and image backgrounds |
| `--color-primary` | `#2F5D43` | Main buttons, links and admin header |
| `--color-dew` | `#DCE8DC` | Success messages and light panels |
| `--color-danger` | `#A8324F` | Errors, delete buttons and low stock |
| `--color-text` | `#2A3029` | Text |

The site has an Arabic and English button. `shared/js/i18n.js` translates the page and sets its direction. To add a text, mark it with `data-i18n` and add its Arabic line to the list in that file.

| Language | Name | Headings | All other text |
| --- | --- | --- | --- |
| English | Rosette | Yeseva One | Mulish |
| Arabic | روزيت | Aref Ruqaa | Almarai |

All four fonts come from Google Fonts.

Shared class names such as `.btn`, `.card`, `.badge` and `.table` are used on every page.

## Photo credits

The photos in `assets/images` come from the free collection on [Unsplash](https://unsplash.com).

| File | Photo |
| --- | --- |
| `hero.jpg` | [Flower buckets outside a shop](https://unsplash.com/photos/pink-flowers-in-gray-steel-bucket-D4Blldtly00) |
| `rose.jpg` | [Rose bouquet](https://unsplash.com/photos/a-bouquet-of-pink-and-white-flowers-laying-on-a-lace-covered-surface-Zk453U_xIuA) |
| `plant.jpg` | [Potted plant](https://unsplash.com/photos/green-snake-plant-on-table-nvo7jmzDDew) |
| `box.jpg` | [Gift box](https://unsplash.com/photos/a-present-wrapped-in-pink-ribbon-on-a-floral-background-6oAWnDGR4JY) |
| `card.jpg` | [Greeting card](https://unsplash.com/photos/a-card-with-a-watercolor-painting-of-flowers-on-it-kP41w58V4jw) |
| `tulip.jpg` | [White tulips](https://unsplash.com/photos/a-vase-of-white-tulips-with-green-leaves-ssaxlODSHSY) |
| `cactus.jpg` | [Cactus](https://unsplash.com/photos/green-cactus-N9lmtlOuaDM) |
| `peony.jpg` | [Roses and peony buds](https://unsplash.com/photos/pink-roses-and-peony-buds-AiTE9NFQZ3I) |
| `peach.jpg` | [Bouquet in cream paper](https://unsplash.com/photos/a-white-flower-bouquet-JdLbwqm3ydw) |

## Project rules

1. Use only HTML, CSS and vanilla JavaScript.
2. Give every page its own `.html` and `.js` file. Do not use inline scripts, `<style>` blocks or `onclick` attributes.
3. Keep the starter folder structure.
4. Send every API request through `api()` in `shared/js/api.js`. Do not call `fetch()` in page scripts.
5. Use only our own group in `config.js`.
6. Show API text with `textContent`, never `innerHTML`.
7. Give every request a loading, success and error state. Show a friendly message for empty lists.
8. Make every page work on a 360 px phone and on a desktop.
9. Give every input a label and every image alt text, and make everything work with the keyboard.
10. Every member commits their own work.

## Git workflow

1. Pull the latest changes before starting work.
2. Work only on the files of your own modules. Tell the team before changing anything in `shared/`.
3. Write your name on the `// MODULE ... · Owner:` line at the top of every JavaScript file you own.
4. Make small commits with clear messages, for example `S1: add category filter`.
5. Push your work at the end of each session.

## Testing

- Test each module against its "Done when" test in the project requirements before marking it complete.
- Test admin changes only on products you created, because all members share the group's real data.
- Check each page at 360 px and at desktop width.
- Check that the browser console shows no errors.

## Progress

- [ ] M0 Foundation
- [ ] S1 Catalogue
- [ ] S2 Accounts
- [ ] S3 Cart
- [ ] S4 Checkout and orders
- [ ] A1 Dashboard
- [ ] A2 Products
- [ ] A3 Categories and customers
- [ ] A4 Orders
