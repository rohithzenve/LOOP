
import { Route, Routes } from "react-router-dom";

import AppLayout from "../components/layout/AppLayout";
import HomePage from "../pages/HomePage";
import BrowsePage from "../pages/BrowsePage";
import PlaceholderPage from "../pages/PlaceholderPage";
import Loginpage from "../pages/login/login.jsx";
import SigninPage from "../pages/signin/signin.jsx";
import ForgetPassword from "../pages/ForgetPassword/ForgetPassword.jsx";
import CreateNewPassword from "../pages/CreateNewPassword/CreateNewPassword.jsx";
import PasswordChanged from "../pages/PasswordChanged/PasswordChanged.jsx";
import Profile from "../pages/profile/Profile.jsx";

const placeholderRoutes = [
  { path: "/search", title: "Search" },
  { path: "/movies", title: "Movies" },
  { path: "/series", title: "Web Series" },
  { path: "/shows", title: "TV Shows" },
  { path: "/categories", title: "Categories" },
  { path: "/watchlist", title: "Watchlist" },
  { path: "/cartoons", title: "Cartoons" },
  { path: "/kids-shows", title: "Kids Shows" },
];

export default function AppRoutes() {
  return (
    <Routes>
      {/* Login page */}
      <Route path="/" element={<Loginpage />} />
      <Route path="/login" element={<Loginpage />} />
      <Route path="/signin" element={<SigninPage />} />
      <Route path="/forgot-password" element={<ForgetPassword />} />
      <Route path="/create-new-password" element={<CreateNewPassword />} />
      <Route path="/password-changed" element={<PasswordChanged />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/" element={<Home />} />

      {/* Main application layout */}
      <Route element={<AppLayout />}>
        <Route path="/home" element={<HomePage />} />

        <Route
          path="/browse/:collection"
          element={<BrowsePage />}
        />

        <Route
  path="/password-changed"
  element={<PasswordChanged />}
/>

        {placeholderRoutes.map((route) => (
          <Route
            key={route.path}
            path={route.path}
            element={<PlaceholderPage title={route.title} />}
          />
        ))}
      </Route>
    </Routes>
  );
}
