# 🍑 LCHE Fruity — Premium E-Commerce Experience

LCHE Fruity is a portfolio-grade, high-end e-commerce platform built to showcase immersive frontend visuals, interactive user flows, and an end-to-end type-safe API infrastructure. Designed around a warm, luxurious color palette (orange, peach, cream, and deep chocolate), the platform is optimized for seamless local development and production scalability.

https://github.com/user-attachments/assets/42be163f-90f4-416d-8db6-155bdfb32962

---

## 🚀 Live Demo & Key Highlights

*   **✨ Immersive GSAP Scroll Animation System**: Implements a synchronized, performance-optimized entrance timeline and scroll-exit system using GreenSock's `ScrollTrigger`.
*   **🛒 Premium Multi-Step Checkout Drawer**: Includes a state-driven cart, validated shipping forms, custom tax/shipping calculations, and an animated order success confirmation panel.
*   **🔗 End-to-End Type Safety**: Features full schema serialization and API bindings using tRPC v11 and Hono, preventing client-server discrepancies.
*   **🔌 Resilient Developer Fallback Engine**: Employs intelligent error-boundaries on database connections and OAuth providers, seamlessly serving mock fallbacks to keep local development uninterrupted.

---

## 🛠️ Tech Stack & Architecture

### Frontend (Client)
*   **Core**: React 19, TypeScript, Vite
*   **Styling**: Tailwind CSS v3 (configured with Radix UI and custom theme tokens)
*   **Animation**: GSAP (GreenSock Animation Platform) + `@gsap/react` for micro-interactions and scroll pinning
*   **State Management**: Zustand (cart and drawer states)
*   **Data Fetching**: `@trpc/react-query` & `@tanstack/react-query` for server-state synchronization

### Backend (Server)
*   **Core API**: Hono (Lightweight standard-compliant web framework) + `@hono/node-server`
*   **API Protocol**: tRPC v11 (for type-safe resolvers and compile-time API check validation)
*   **Session Management**: JWT session creation and verification via the `jose` library
*   **Database ORM**: Drizzle ORM + Drizzle Kit
*   **Database**: MySQL (via `mysql2`)
*   **Media Storage**: AWS S3 SDK (pre-signed upload URLs)

---

## 📐 Database Schema & Architecture

The database is built on a structured MySQL schema managed by Drizzle ORM.

```mermaid
erDiagram
    users {
        int id PK
        varchar unionId UK
        varchar name
        varchar email
        text avatar
        enum role
        timestamp createdAt
        timestamp updatedAt
        timestamp lastSignInAt
    }
    categories {
        int id PK
        varchar name
        varchar slug UK
        text description
        text image
        timestamp createdAt
    }
    products {
        int id PK
        varchar name
        varchar slug UK
        text description
        text shortDescription
        decimal price
        decimal compareAtPrice
        text image
        text images
        bigint categoryId FK
        varchar sku
        int inventory
        int featured
        text tags
        text benefits
        text ingredients
        varchar volume
        timestamp createdAt
        timestamp updatedAt
    }
    cart_items {
        int id PK
        bigint userId FK
        varchar sessionId
        bigint productId FK
        int quantity
        timestamp createdAt
        timestamp updatedAt
    }
    orders {
        int id PK
        bigint userId FK
        varchar sessionId
        enum status
        decimal total
        text shippingAddress
        timestamp createdAt
        timestamp updatedAt
    }
    order_items {
        int id PK
        bigint orderId FK
        bigint productId FK
        int quantity
        decimal price
        timestamp createdAt
    }

    categories ||--o{ products : "has many"
    users ||--o{ cart_items : "has many"
    users ||--o{ orders : "has many"
    products ||--o{ cart_items : "contains"
    orders ||--o{ order_items : "contains"
    products ||--o{ order_items : "sold in"
```

---

## ⚡ Key Engineering Challenges & Solutions

### 1. Coordinated ScrollTrigger & Entrance Animation Sync
**The Challenge**: On page mount, the GSAP entrance timeline ran asynchronously, while the ScrollTrigger exit timeline was created synchronously immediately afterward. If the user scrolled during the first 1.5 seconds, or if the page loaded mid-scroll, both timelines fought over the same DOM properties (`opacity`, `y`, `scale`), leading to jumpy visuals, incomplete transitions, or elements permanently vanishing.

**The Solution**:
*   Refactored the exit timeline `.to()` animations into explicit `.fromTo()` sequences that lock starting values (`opacity: 1`, `y: 0`), using `immediateRender: false` to prevent timeline collisions on mount.
*   Implemented a coordinated scroll event listener. The moment user scrolling is detected (`window.scrollY > 50`), the entrance timeline is immediately forced to completion (`tl.progress(1)`), releasing the styling attributes and giving the ScrollTrigger timeline sole execution control.
*   Once the entrance timeline completes (either naturally or via scroll override), the scroll event listener is automatically unbound, leaving zero overhead on normal scrolling.

### 2. E2E Type Safety & Modular Architecture
**The Challenge**: Restricting API drift between the Node.js / Hono backend and the React / Vite frontend.

**The Solution**: The project is structured with a contracts directory (`/contracts`) that exports shared constants, validation schemas, and types. The tRPC `AppRouter` type signature is exported directly from the server entry point (`api/router.ts`) and consumed by the React client-side trpc bindings, ensuring compile-time safety and automatic client autocompletion for queries and mutations.

### 3. Graceful Connection & Auth Fallbacks (Resilient Dev Mode)
**The Challenge**: Ensuring the project runs and compiles smoothly in local development settings where environment variables, MySQL, or OAuth connections might be missing.

**The Solution**:
*   **Database Grace**: The database connection wrapper parses the environment. If `DATABASE_URL` is missing, it catches the throw, raises a descriptive warning, and forces the tRPC resolvers to fetch categories and products from `api/lib/mock-data.ts`.
*   **OAuth Fallback**: The server-side authentication module defaults to standard session cookies. If Kimi OAuth variables are missing, the login screen automatically renders a **Sign in with Demo Account** button. Clicking this invokes a local resolver that writes a signed session token for a mock user, allowing complete dashboard layout checking without external service requirements.
*   **URL Resolver Boundaries**: Fixed a startup crash caused by `new URL(env.kimiAuthUrl)` executing synchronously at module load time when the env parameter was blank, by implementing a conditional fallback base URL in development.

---

## 📂 Project Directory Structure

```text
├── api/                       # Hono & tRPC Backend Server
│   ├── kimi/                  # Auth, platform, and session managers
│   ├── lib/                   # Utility handlers (cookies, env, HTTP client, mock-data)
│   ├── queries/               # Drizzle queries (connections & users)
│   ├── auth-router.ts         # User auth mutations & mock handlers
│   ├── cart-router.ts         # Database and session-based cart management
│   ├── order-router.ts        # Order placing & items transaction handlers
│   ├── product-router.ts      # Product and category query endpoints
│   ├── router.ts              # Core tRPC appRouter registry
│   └── boot.ts                # Hono server bootstrap and adapter configurations
├── contracts/                 # Shared TypeScript models and constants
├── db/                        # Database schemas, relationships, migrations, and seed scripts
├── src/                       # React Frontend Application
│   ├── components/            # UI components (Layouts, Drawer, and shadcn primitives)
│   ├── store/                 # Zustand state store (cart state management)
│   ├── sections/              # Scroll-driven page segments (Hero, ProductGrid, Features)
│   ├── pages/                 # Routing views (Home, Login, NotFound)
│   ├── main.tsx               # Client entry point
│   └── index.css              # Global styles (Tailwind layers & root color tokens)
└── drizzle.config.ts          # Drizzle ORM configuration file
```

---

## 🛠️ Installation & Setup

### Prerequisites
*   Node.js (v20+ recommended)
*   MySQL (Optional, fallback provided)

### Step 1: Install Dependencies
Resolve peer dependency conflicts (due to React 19 template limits) by executing:
```bash
npm install --legacy-peer-deps
```

### Step 2: Configure Environment Variables
Create a `.env` file in the root directory (based on `.env.example`):
```env
DATABASE_URL=mysql://user:password@localhost:3306/fruity
APP_SECRET=your-secure-app-secret-key-32-chars-long
```

### Step 3: Run Database Migrations (If Database is Configured)
Generate and push database tables:
```bash
npm run db:push
```

---

## 🚀 Running the Application

### Development Server
Starts the frontend Vite development server and Hono API server concurrently:
```bash
npm run dev
```
Open [http://localhost:3000/](http://localhost:3000/) in your browser.

### Production Build
Builds the client application bundle and compiles the backend bootstrap script using `esbuild`:
```bash
npm run build
```

Start the compiled production node server:
```bash
npm run start
```
