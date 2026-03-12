import { Toaster } from "@/components/ui/sonner";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { Header } from "./components/Header";
import { AppProvider } from "./context/AppContext";
import { CartProvider } from "./context/CartContext";
import { Cart } from "./pages/Cart";
import { CategoryProducts } from "./pages/CategoryProducts";
import { Home } from "./pages/Home";
import { OrderSuccess } from "./pages/OrderSuccess";
import { ProductDetail } from "./pages/ProductDetail";
import { SearchResults } from "./pages/SearchResults";

const rootRoute = createRootRoute({
  component: () => (
    <AppProvider>
      <CartProvider>
        <div className="max-w-lg mx-auto min-h-screen bg-background">
          <Header />
          <Outlet />
          <footer className="text-center py-4 px-4 text-xs text-muted-foreground border-t border-border">
            © {new Date().getFullYear()}.{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors"
            >
              Built with ❤️ using caffeine.ai
            </a>
          </footer>
        </div>
        <Toaster richColors position="top-center" />
      </CartProvider>
    </AppProvider>
  ),
});

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: Home,
});
const categoryRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/category/$id",
  component: CategoryProducts,
});
const productRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/product/$id",
  component: ProductDetail,
});
const cartRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/cart",
  component: Cart,
});
const orderSuccessRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/order-success",
  component: OrderSuccess,
});
const searchRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/search",
  validateSearch: (search: Record<string, unknown>) => ({
    q: (search.q as string) ?? "",
  }),
  component: SearchResults,
});

const routeTree = rootRoute.addChildren([
  homeRoute,
  categoryRoute,
  productRoute,
  cartRoute,
  orderSuccessRoute,
  searchRoute,
]);
const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
