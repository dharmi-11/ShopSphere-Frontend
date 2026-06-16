# ShopSphere Frontend

ShopSphere Frontend is the customer-facing and admin-facing web app for the ShopSphere capstone project.
It is built with Next.js, TypeScript, and Tailwind CSS, and connects to the NestJS backend through REST APIs.

## Project Overview

This frontend covers the complete e-commerce user journey:

- Browse products
- Search and filter the catalog
- View product details
- Add items to cart
- Checkout and place orders
- View user dashboard and order history
- Access admin dashboard for product and order management

## Features

- Responsive, modern storefront UI
- JWT-based login and registration flow
- Protected user dashboard
- Protected admin dashboard
- Product search, category filter, and price filter
- Cart summary with quantity updates
- Checkout flow connected to backend orders API
- Basic frontend unit tests with Vitest

## Tech Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4
- React Hook Form
- Zod validation
- Vitest

## Folder Structure

```text
src/
  app/
    admin/
    cart/
    checkout/
    dashboard/
    login/
    products/
    register/
  components/
    auth/
    layout/
    products/
    providers/
    ui/
  contexts/
  hooks/
  lib/
  types/
```

## Installation Steps

```bash
npm install
```

## Environment Variables

Create a `.env.local` file using the sample below:

```env
NEXT_PUBLIC_API_URL=http://localhost:4000/api
```

## How To Run Locally

1. Start the backend first on port `4000`.
2. In the frontend folder, run:

```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000).

## API Documentation Link

- Local backend Swagger docs: [http://localhost:4000/api/docs](http://localhost:4000/api/docs)

## Testing Instructions

Run frontend tests:

```bash
npm test
```

Run lint:

```bash
npm run lint
```

Production build verification used during development:

```bash
npx next build --webpack
```

Note:
On this local Windows environment, Next.js native SWC bindings were unavailable, so the build was verified using the official WASM fallback with Webpack mode. On Vercel, the normal build environment should work without that local workaround.

## Deployment Instructions

### Vercel

1. Push this folder to a repository named `ShopSphere-Frontend`.
2. Import the repo into Vercel.
3. Set environment variable:

```env
NEXT_PUBLIC_API_URL=https://your-backend-url.onrender.com/api
```

4. Deploy.

## Screenshots Placeholder

- Home page screenshot
- Products page screenshot
- Product details page screenshot
- Cart page screenshot
- Checkout page screenshot
- User dashboard screenshot
- Admin dashboard screenshot

## GitHub And Live Link Placeholders

- GitHub Repo: [https://github.com/dharmi-11/ShopSphere-Frontend](https://github.com/dharmi-11/ShopSphere-Frontend)
- Live Site: [https://shopsphere-frontend-snowy.vercel.app](https://shopsphere-frontend-snowy.vercel.app)

## College-Friendly Explanation

This frontend is good for viva because every page maps directly to a real feature:

- `Home` explains the purpose of the project
- `Products` explains API integration and filtering
- `Cart` explains state management and backend persistence
- `Checkout` explains order placement
- `Dashboard` explains protected routes
- `Admin` explains role-based access and CRUD operations

## Viva-Friendly Project Summary

ShopSphere Frontend is the presentation layer of the project.
It takes user input, calls backend APIs, shows catalog and order data, protects routes based on JWT login, and offers separate dashboards for normal users and admins.
