# Equinox Assignment

This is a [Next.js](https://nextjs.org) project built to demonstrate modern web development practices, including state management, form handling, data fetching, and internationalization.

## 🚀 Features

The project is structured into two main feature sets:

### 1. Product Management (Question 1)
A complete CRUD (Create, Read, Update, Delete) application for managing products.
- **Product List**: View all products with pagination, sorting, and search functionality.
- **Add/Edit Product**: Comprehensive forms with validation for creating and updating products.
- **Persistence**: Product data is persisted locally using `zustand` middleware, allowing changes to remain after page reloads.
- **API Integration**: Fetches initial data from [FakeStoreAPI](https://fakestoreapi.com/).

### 2. Berry Explorer (Question 2)
A feature to explore data, demonstrating external API integration and data presentation.
- **Data Fetching**: Retrieves data about berries (likely from PokeAPI).
- **Presentation**: Displays data in a user-friendly format.

### 🌐 Internationalization (i18n)
- Built with `next-intl` for seamless multi-language support.
- Easily switch between supported languages (e.g., English, Indonesian).

## 🛠️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **State Management**: [Zustand](https://github.com/pmndrs/zustand)
- **Data Fetching**: [TanStack Query](https://tanstack.com/query/latest) (React Query)
- **Forms**: [React Hook Form](https://react-hook-form.com/) with [Zod](https://zod.dev/) validation
- **UI Components**: [Radix UI](https://www.radix-ui.com/) primitives, [Lucide React](https://lucide.dev/) icons, [Sonner](https://sonner.emilkowal.ski/) for toasts.
- **Utilities**: `use-debounce`, `clsx`, `tailwind-merge`

## 📂 Project Structure

```
├── app/                # Next.js App Router pages and layouts
├── components/         # Shared UI components (ui, layout, etc.)
├── features/           # Feature-specific code (Question 1, Question 2)
│   ├── question-1/     # Product management logic
│   └── question-2/     # Berry explorer logic
├── i18n/               # Internationalization configuration
├── lib/                # Utility functions (API client, etc.)
├── messages/           # Translation files (en.json, id.json)
├── store/              # Global state management (Zustand stores)
└── public/             # Static assets
```

## 🏁 Getting Started

First, install the dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
```

Then, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 📜 Scripts

- `npm run dev`: Starts the development server.
- `npm run build`: Builds the application for production.
- `npm run start`: Starts the production server.
- `npm run lint`: Runs ESLint to check for code quality issues.
