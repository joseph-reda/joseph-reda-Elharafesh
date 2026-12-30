// src/pages/admin/ProtectedRoute.jsx
// دي حماية للواجهة بس. الحماية الحقيقية في قواعد Firebase اللي بترفض أي كتابة من غير الأدمن.
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { Loading } from "../../components/States";

export default function ProtectedRoute({ children }) {
    const { user, isAdmin, loading } = useAuth();
    const location = useLocation();

    if (loading) return <Loading label="بنتأكد من الدخول" />;
    if (!user || !isAdmin) {
        return <Navigate to="/admin/login" state={{ from: location.pathname + location.search }} replace />;
    }
    return children;
}
