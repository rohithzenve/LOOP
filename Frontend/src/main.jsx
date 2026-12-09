import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import { AuthProvider } from "./context/AuthContext";
import { ProfileProvider } from "./context/ProfileContext";
import { MoviesProvider } from "./context/MoviesContext";
import { WatchlistProvider } from "./context/WatchlistContext";
import { MovieModalProvider } from "./context/MovieModalContext";
import App from "./App";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <ProfileProvider>
            <MoviesProvider>
              <WatchlistProvider>
                <MovieModalProvider>
                  <App />
                </MovieModalProvider>
              </WatchlistProvider>
            </MoviesProvider>
          </ProfileProvider>
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  </StrictMode>,
);
