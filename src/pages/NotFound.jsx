// src/pages/NotFound.jsx
import { Link } from "react-router-dom";

export default function NotFound() {
    return (
        <div className="mx-auto max-w-md px-4 py-24 text-center">
            <p className="font-display text-7xl text-nile">٤٠٤</p>
            <h1 className="mt-4 text-xl font-bold">الصفحة دي مش موجودة</h1>
            <p className="mt-2 text-muted">يمكن الرابط اتكتب غلط أو الصفحة اتشالت.</p>
            <Link to="/category" className="btn-primary mt-6">
                روح لكل الكتب
            </Link>
        </div>
    );
}
