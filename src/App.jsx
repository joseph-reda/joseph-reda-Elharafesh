// src/App.jsx
import { lazy, Suspense } from "react";
import { Routes, Route, Outlet } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ScrollManager from "./components/ScrollManager";
import { Loading } from "./components/States";
import Home from "./pages/Home";

const Category = lazy(() => import("./pages/Category"));
const BookDetails = lazy(() => import("./pages/BookDetails"));
const Cart = lazy(() => import("./pages/Cart"));
const Contact = lazy(() => import("./pages/Contact"));
const Search = lazy(() => import("./pages/Search"));
const NotFound = lazy(() => import("./pages/NotFound"));

// لوحة التحكم في ملف لوحدها، فالزوار مش بينزّلوها
const AdminLogin = lazy(() => import("./pages/admin/AdminLogin"));
const ManageBooks = lazy(() => import("./pages/admin/ManageBooks"));
const ProtectedRoute = lazy(() => import("./pages/admin/ProtectedRoute"));

function SiteLayout() {
    return (
        <div className="flex min-h-screen flex-col">
            <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:right-4 focus:top-4 focus:z-50 focus:rounded focus:bg-ochre focus:px-3 focus:py-2">
                اقفز للمحتوى
            </a>
            <Header />
            <main id="main" className="flex-1">
                <Suspense fallback={<Loading label="بنفتح الصفحة" />}>
                    <Outlet />
                </Suspense>
            </main>
            <Footer />
        </div>
    );
}

export default function App() {
    return (
        <>
            <ScrollManager />
            <Toaster
                position="bottom-center"
                toastOptions={{
                    duration: 2500,
                    style: { background: "#17231E", color: "#F6F5F1", fontFamily: "inherit", borderRadius: 4 },
                }}
            />
            <Routes>
                <Route path="/admin/login" element={<Suspense fallback={<Loading />}><AdminLogin /></Suspense>} />
                <Route
                    path="/admin/manage-books"
                    element={
                        <Suspense fallback={<Loading />}>
                            <ProtectedRoute>
                                <ManageBooks />
                            </ProtectedRoute>
                        </Suspense>
                    }
                />
                <Route element={<SiteLayout />}>
                    <Route index element={<Home />} />
                    <Route path="category" element={<Category />} />
                    <Route path="category/:name" element={<Category />} />
                    <Route path="book/:id" element={<BookDetails />} />
                    <Route path="cart" element={<Cart />} />
                    <Route path="contact" element={<Contact />} />
                    <Route path="search" element={<Search />} />
                    <Route path="*" element={<NotFound />} />
                </Route>
            </Routes>
        </>
    );
}
