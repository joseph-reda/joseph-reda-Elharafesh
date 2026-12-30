// src/context/CartContext.jsx
// السلة بتحفظ أكواد الكتب بس. السعر والحالة بييجوا دايماً من القاعدة،
// عشان لو كتاب اتباع أو سعره اتغير، السلة تعرف.
// كل كتاب نسخة واحدة، فمفيش كمية.
import { createContext, useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";

const CartContext = createContext(null);
const KEY = "harafesh-cart";

function readSaved() {
    try {
        const saved = JSON.parse(localStorage.getItem(KEY) || "null");
        if (Array.isArray(saved)) return saved.filter((id) => typeof id === "string");
        // ترحيل السلة القديمة اللي كانت بتحفظ الكتاب كله
        const legacy = JSON.parse(localStorage.getItem("cart") || "[]");
        return Array.isArray(legacy) ? legacy.map((b) => b?.id).filter(Boolean) : [];
    } catch {
        return [];
    }
}

export function CartProvider({ children }) {
    const [ids, setIds] = useState(readSaved);

    useEffect(() => {
        try {
            localStorage.setItem(KEY, JSON.stringify(ids));
            localStorage.removeItem("cart");
        } catch {
            /* التخزين ممكن يبقى مقفول في وضع التصفح الخفي */
        }
    }, [ids]);

    const has = (id) => ids.includes(id);

    const add = (book) => {
        if (!book?.id) return;
        if (book.status === "sold") {
            toast.error("الكتاب ده اتباع");
            return;
        }
        if (has(book.id)) return;
        setIds((prev) => [...prev, book.id]);
        toast.success(`اتضاف «${book.title}» للحجز`);
    };

    const removeItem = (id) => setIds((prev) => prev.filter((x) => x !== id));
    const clear = () => setIds([]);
    const toggle = (book) => (has(book.id) ? removeItem(book.id) : add(book));

    return (
        <CartContext.Provider value={{ ids, count: ids.length, has, add, remove: removeItem, toggle, clear }}>
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    return useContext(CartContext);
}
