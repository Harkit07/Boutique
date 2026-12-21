import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";

import "./bones/registry";

import {
  AuthProvider,
  UiProvider,
  SuitsProvider,
  FilterProvider,
  WishlistProvider,
} from "./context/MyContext";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      gcTime: 1000 * 60 * 10,
    },
  },
});

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <UiProvider>
            <SuitsProvider>
              <FilterProvider>
                <WishlistProvider>
                  <App />
                </WishlistProvider>
              </FilterProvider>
            </SuitsProvider>
          </UiProvider>
        </AuthProvider>
      </QueryClientProvider>
    </BrowserRouter>
  </StrictMode>,
);
