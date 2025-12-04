import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import BookListPage from "./pages/BookListPage";
import SeedBooksPage from "./utils/SeedBooksPage/SeedBooksPage";
import FindLibraryPage from "./pages/FindLibraryPage";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import { AuthProvider } from "./context/AuthContext";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />

        <div className="main-content">
          <Routes>
            {/* ROTAS PÚBLICAS */}
            <Route path="/" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            {/* ROTAS PROTEGIDAS */}
            <Route
              path="/books"
              element={
                <ProtectedRoute>
                  <BookListPage />
                </ProtectedRoute>
              }
            />

            <Route
              path="/find-library"
              element={
                <ProtectedRoute>
                  <FindLibraryPage />
                </ProtectedRoute>
              }
            />

            <Route
              path="/seed"
              element={
                <ProtectedRoute>
                  <SeedBooksPage />
                </ProtectedRoute>
              }
            />
          </Routes>
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}
