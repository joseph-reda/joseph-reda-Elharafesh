// src/pages/admin/AdminLogin.jsx
import { useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { STORE } from "../../config";

const messages = {
    "auth/invalid-credential": "الإيميل أو الباسورد غلط.",
    "auth/invalid-email": "الإيميل مكتوب غلط.",
    "auth/too-many-requests": "محاولات كتير. استنى شوية وجرّب تاني.",
    "auth/network-request-failed": "مفيش اتصال بالإنترنت.",
    "auth/operation-not-allowed": "تسجيل الدخول بالإيميل مش متفعّل في Firebase.",
};

export default function AdminLogin() {
    const { login, user, isAdmin, loading, logout } = useAuth();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [busy, setBusy] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();
    const next = location.state?.from || "/admin/manage-books";

    if (!loading && user && isAdmin) return <Navigate to={next} replace />;

    const submit = async (e) => {
        e.preventDefault();
        setError("");
        setBusy(true);
        try {
            await login(email, password);
            navigate(next, { replace: true });
        } catch (err) {
            setError(messages[err.code] || "تسجيل الدخول ما نجحش. جرّب تاني.");
        } finally {
            setBusy(false);
        }
    };

    return (
        <div className="grid min-h-screen place-items-center bg-nile px-4">
            <form onSubmit={submit} className="w-full max-w-sm rounded-sm bg-sheet p-8 shadow-xl">
                <p className="font-display text-4xl text-nile">{STORE.name}</p>
                <h1 className="mb-6 mt-1 text-muted">دخول الإدارة</h1>

                {user && !isAdmin && !loading && (
                    <p role="alert" className="mb-4 rounded-sm bg-stamp/10 p-3 text-sm text-stamp">
                        الحساب ده ({user.email}) مش أدمن.{" "}
                        <button type="button" onClick={logout} className="underline">
                            اخرج منه
                        </button>
                    </p>
                )}

                <label className="label" htmlFor="email">الإيميل</label>
                <input id="email" type="email" autoComplete="username" required value={email} onChange={(e) => setEmail(e.target.value)} className="field" />

                <label className="label mt-4" htmlFor="password">الباسورد</label>
                <input id="password" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} className="field" />

                {error && <p role="alert" className="mt-4 text-sm text-stamp">{error}</p>}

                <button type="submit" disabled={busy} className="btn-primary mt-6 w-full py-3">
                    {busy ? "بندخّلك…" : "ادخل"}
                </button>
            </form>
        </div>
    );
}
