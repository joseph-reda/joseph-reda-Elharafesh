// src/components/ScrollManager.jsx
// صفحة جديدة: نطلع لفوق. رجوع (Back): نرجّع مكانك اللي كنت فيه.
import { useEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

const storageKey = (k) => `scroll:${k}`;

export default function ScrollManager() {
    const location = useLocation();
    const type = useNavigationType();

    useEffect(() => {
        if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";
    }, []);

    // نسجّل مكان التمرير للصفحة الحالية أول بأول
    useEffect(() => {
        let frame = 0;
        const onScroll = () => {
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(() =>
                sessionStorage.setItem(storageKey(location.key), String(window.scrollY))
            );
        };
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener("scroll", onScroll);
        };
    }, [location.key]);

    useEffect(() => {
        if (type !== "POP") {
            window.scrollTo(0, 0);
            return;
        }
        const y = Number(sessionStorage.getItem(storageKey(location.key)) || 0);
        // الكتب بتيجي من الكاش، فبنحاول كام مرة لحد ما الصفحة تبقى طويلة كفاية
        let tries = 0;
        const timer = setInterval(() => {
            window.scrollTo(0, y);
            if (Math.abs(window.scrollY - y) < 2 || ++tries > 10) clearInterval(timer);
        }, 50);
        return () => clearInterval(timer);
    }, [location.key, type]);

    return null;
}
