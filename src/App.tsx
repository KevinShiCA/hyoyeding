import { ChakraProvider } from "@chakra-ui/react";
import {
  BrowserRouter,
  Navigate,
  Outlet,
  Route,
  Routes,
} from "react-router-dom";
import { HomePage } from "./HomePage/HomePage";
import { ServicesPage } from "./ServicesPage/ServicesPage";
import BookingPage from "./BookingPage/BookingPage";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { ScrollToTop } from "./components/ScrollToTop";
import { AdminLoginPage } from "./AdminLoginPage/AdminLoginPage";
import { AdminDashboardPage } from "./AdminDashboardPage/AdminDashboardPage";
import "./App.css";

function AppLayout() {
  return (
    <>
      <Header />

      <Outlet />

      <Footer />
    </>
  );
}

function AdminLayout() {
  return (
    <ChakraProvider>
      <Outlet />
    </ChakraProvider>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />

      <Routes>
        <Route path="/" element={<AppLayout />}>
          <Route index element={<HomePage />} />

          <Route path="services" element={<ServicesPage />} />

          <Route path="booking" element={<BookingPage />} />
        </Route>

        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="login" replace />} />

          <Route path="login" element={<AdminLoginPage />} />

          <Route path="dashboard" element={<AdminDashboardPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
