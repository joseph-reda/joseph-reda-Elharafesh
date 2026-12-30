// src/services/books.js
// كل التعامل مع قاعدة البيانات في ملف واحد.
import { ref, get, push, update, remove } from "firebase/database";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { db } from "../firebase";
import { DEFAULT_ORDER, SOLD_ORDER } from "../config";

const BOOKS = "books";

function toArray(images) {
    if (!images) return [];
    const list = Array.isArray(images) ? images : typeof images === "object" ? Object.values(images) : [images];
    return list.filter((u) => typeof u === "string" && u.trim() !== "");
}

// تحويل أي كتاب جاي من القاعدة لشكل ثابت
export function normalizeBook(id, raw = {}) {
    const order = Number.isFinite(Number(raw.order)) && raw.order !== null && raw.order !== "" ? Number(raw.order) : DEFAULT_ORDER;
    return {
        id,
        title: raw.title || "",
        author: raw.author || "",
        transl: raw.transl || "",
        type: raw.type || "عربي",
        category: raw.category || "",
        price: Number(raw.price) || 0,
        HPaper: raw.HPaper || "",
        description: raw.description || "",
        status: raw.status === "sold" ? "sold" : "available",
        order,
        images: toArray(raw.images),
        createdAt: Number(raw.createdAt) || 0,
        updatedAt: Number(raw.updatedAt) || 0,
    };
}

// الترتيب: المتاح الأول، وبعدين الترتيب (الأكبر الأول)، وبعدين الأحدث
export function compareBooks(a, b) {
    if (a.status !== b.status) return a.status === "available" ? -1 : 1;
    if (b.order !== a.order) return b.order - a.order;
    return b.createdAt - a.createdAt;
}

export function byNewest(a, b) {
    return b.createdAt - a.createdAt;
}

export async function fetchBooks() {
    const snap = await get(ref(db, BOOKS));
    if (!snap.exists()) return [];
    return Object.entries(snap.val())
        .map(([id, raw]) => normalizeBook(id, raw))
        .sort(compareBooks);
}

// كل الصفحات بتشارك نفس الكاش، فالقاعدة بتتحمّل مرة واحدة بس لكل زيارة
export function useBooks() {
    return useQuery({
        queryKey: [BOOKS],
        queryFn: fetchBooks,
        staleTime: 5 * 60 * 1000,
    });
}

export function useBook(id) {
    const queryClient = useQueryClient();
    return useQuery({
        queryKey: [BOOKS, id],
        enabled: Boolean(id),
        queryFn: async () => {
            const snap = await get(ref(db, `${BOOKS}/${id}`));
            return snap.exists() ? normalizeBook(id, snap.val()) : null;
        },
        // لو القائمة متحملة بالفعل، اعرض الكتاب منها فوراً
        initialData: () => queryClient.getQueryData([BOOKS])?.find((b) => b.id === id),
        staleTime: 60 * 1000,
    });
}

// تجهيز البيانات قبل الحفظ: الكتاب المباع ترتيبه 0 دايماً
function toRecord(book) {
    const status = book.status === "sold" ? "sold" : "available";
    const order = status === "sold" ? SOLD_ORDER : Math.min(5, Math.max(1, Number(book.order) || DEFAULT_ORDER));
    return {
        title: String(book.title || "").trim(),
        author: String(book.author || "").trim(),
        transl: String(book.transl || "").trim(),
        type: book.type || "عربي",
        category: book.category,
        price: Number(book.price) || 0,
        HPaper: String(book.HPaper || "").trim(),
        description: String(book.description || "").trim(),
        status,
        order,
        images: toArray(book.images),
        createdAt: Number(book.createdAt) || Date.now(),
        updatedAt: Date.now(),
    };
}

export function useBookMutations() {
    const queryClient = useQueryClient();
    const refresh = () => queryClient.invalidateQueries({ queryKey: [BOOKS] });

    const save = useMutation({
        mutationFn: async (book) => {
            const record = toRecord(book);
            if (book.id) {
                await update(ref(db, `${BOOKS}/${book.id}`), record);
                return { id: book.id, ...record };
            }
            const newRef = await push(ref(db, BOOKS), record);
            return { id: newRef.key, ...record };
        },
        onSuccess: refresh,
    });

    const setStatus = useMutation({
        mutationFn: async ({ book, status }) => {
            const patch = {
                status,
                order: status === "sold" ? SOLD_ORDER : book.order > 0 ? book.order : DEFAULT_ORDER,
                updatedAt: Date.now(),
            };
            await update(ref(db, `${BOOKS}/${book.id}`), patch);
        },
        onSuccess: refresh,
    });

    const destroy = useMutation({
        mutationFn: (id) => remove(ref(db, `${BOOKS}/${id}`)),
        onSuccess: refresh,
    });

    return { save, setStatus, destroy };
}

// بحث عربي: بيتجاهل الهمزات والتاء المربوطة والياء والتشكيل
export function normalizeArabic(str) {
    return String(str || "")
        .toLowerCase()
        .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
        .replace(/[آأإٱا]/g, "ا")
        .replace(/ة/g, "ه")
        .replace(/[يى]/g, "ى")
        .replace(/[ؤئء]/g, "")
        .replace(/\s+/g, " ")
        .trim();
}

export function searchBooks(books, query) {
    const q = normalizeArabic(query);
    if (!q) return [];
    return books.filter((b) =>
        [b.title, b.author, b.transl].some((field) => normalizeArabic(field).includes(q))
    );
}
