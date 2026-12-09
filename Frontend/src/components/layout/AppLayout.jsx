import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import MovieDetailModal from "../movies/MovieDetailModal";
import { MoviesProvider } from "../../context/MoviesContext";
import { WatchlistProvider } from "../../context/WatchlistContext";
import { MovieModalProvider } from "../../context/MovieModalContext";

export default function AppLayout() {
  return (
    <MoviesProvider>
      <WatchlistProvider>
        <MovieModalProvider>
          <div className="relative min-h-screen pb-28">
            <span className="pointer-events-none absolute left-6 top-5 z-30 text-2xl font-black tracking-[0.3em] text-primary md:left-14">
              LOOP
            </span>
            <Outlet />
            <Sidebar />
            <MovieDetailModal />
          </div>
        </MovieModalProvider>
      </WatchlistProvider>
    </MoviesProvider>
  );
}
