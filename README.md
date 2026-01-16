# Admin Billing Dashboard

A modern, responsive Admin Billing Dashboard built with React, TypeScript, and Tailwind CSS.

## Features

- 🎨 Modern, clean UI design
- 📊 Real-time dashboard statistics
- 📋 Data tables with API integration
- 🔍 Search functionality
- 🔔 Notifications
- 👤 Admin profile management
- 📱 Responsive design

## Tech Stack

- **React** 18.2.0
- **TypeScript** (strict mode)
- **Tailwind CSS** for styling
- **React Router** for navigation
- **Axios** for API calls
- **Lucide React** for icons

## Project Structure

```
src/
 ├── components/
 │    ├── Sidebar.tsx
 │    ├── Navbar.tsx
 │    ├── StatCard.tsx
 │    ├── DataTable.tsx
 ├── pages/
 │    └── Dashboard.tsx
 ├── services/
 │    └── api.ts
 ├── hooks/
 │    └── useFetch.ts
 ├── types/
 │    ├── dashboard.ts
 │    ├── invoice.ts
 │    ├── product.ts
 │    └── api.ts
 ├── layouts/
 │    └── DashboardLayout.tsx
```

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

### Build

```bash
npm run build
```

## API Configuration

The application expects the following API endpoints:

- `GET /api/dashboard/stats` - Dashboard statistics
- `GET /api/invoices/recent` - Recent invoices
- `GET /api/products/low-stock` - Low stock products
- `GET /api/admin/profile` - Admin profile

Set the API base URL using the `VITE_API_BASE_URL` environment variable:

```bash
VITE_API_BASE_URL=http://localhost:3000/api npm run dev
```

## Environment Variables

Create a `.env` file in the root directory:

```
VITE_API_BASE_URL=http://localhost:3000/api
```

## Authentication

The application uses Bearer token authentication. Store the token in localStorage with the key `authToken`.

## License

MIT

