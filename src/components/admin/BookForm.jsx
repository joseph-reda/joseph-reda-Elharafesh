// src/components/admin/BookForm.jsx
// فورم الإضافة والتعديل. الصور القديمة والجديدة متشالين في قايمتين منفصلين،
// فمسح أي صورة بيمسحها هي بالظبط.
import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { FiX, FiUpload } from "react-icons/fi";
import { useBookMutations } from "../../services/books";
import { uploadToCloudinary } from "../../services/cloudinary";
import { CATEGORIES, BOOK_TYPES, DEFAULT_ORDER } from "../../config";

const EMPTY = {
    title: "",
    author: "",
    transl: "",
    type: BOOK_TYPES[0],
    category: CATEGORIES[0],
    price: "",
    HPaper: "",
    description: "",
    status: "available",
    order: DEFAULT_ORDER,
};

const ORDERS = [
    [5, "5، أول حاجة"],
    [4, "4"],
    [3, "3، العادي"],
    [2, "2"],
    [1, "1، آخر المتاح"],
];

export default function BookForm({ book, onClose }) {
    const { save } = useBookMutations();
    const [form, setForm] = useState(() => (book ? { ...EMPTY, ...book, order: book.order || DEFAULT_ORDER } : EMPTY));
    const [existing, setExisting] = useState(book?.images || []);
    const [files, setFiles] = useState([]); // [{ file, url }]
    const [busy, setBusy] = useState(false);
    const dialog = useRef(null);

    useEffect(() => {
        dialog.current?.querySelector("input")?.focus();
        const onKey = (e) => e.key === "Escape" && !busy && onClose();
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [onClose, busy]);

    // تنضيف روابط المعاينة من الذاكرة لما الفورم يتقفل
    const filesRef = useRef(files);
    filesRef.current = files;
    useEffect(() => () => filesRef.current.forEach((f) => URL.revokeObjectURL(f.url)), []);

    const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

    const addFiles = (e) => {
        const picked = Array.from(e.target.files || []).filter((f) => f.type.startsWith("image/"));
        setFiles((prev) => [...prev, ...picked.map((file) => ({ file, url: URL.createObjectURL(file) }))]);
        e.target.value = "";
    };

    const submit = async (e) => {
        e.preventDefault();
        if (!form.title.trim() || !form.author.trim() || !(Number(form.price) > 0)) {
            toast.error("العنوان والمؤلف والسعر مطلوبين، والسعر لازم يكون أكبر من صفر.");
            return;
        }
        setBusy(true);
        try {
            const uploaded = files.length ? await uploadToCloudinary(files.map((f) => f.file)) : [];
            await save.mutateAsync({ ...form, id: book?.id, images: [...existing, ...uploaded] });
            toast.success(book ? "التعديلات اتحفظت" : "الكتاب اتضاف");
            onClose();
        } catch (err) {
            console.error(err);
            const denied = String(err?.code || err?.message).includes("PERMISSION_DENIED");
            toast.error(denied ? "مش مسموح بالحفظ. اتأكد إنك داخل بحساب الأدمن." : err.message || "الحفظ ما نجحش.");
        } finally {
            setBusy(false);
        }
    };

    const sold = form.status === "sold";

    return (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-ink/60 sm:items-center sm:p-4" onMouseDown={(e) => e.target === e.currentTarget && !busy && onClose()}>
            <form
                ref={dialog}
                onSubmit={submit}
                role="dialog"
                aria-modal="true"
                aria-labelledby="book-form-title"
                className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-lg bg-sheet sm:rounded-sm"
            >
                <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-sheet px-6 py-4">
                    <h2 id="book-form-title" className="text-xl font-bold">
                        {book ? "تعديل الكتاب" : "كتاب جديد"}
                    </h2>
                    <button type="button" onClick={onClose} disabled={busy} aria-label="اقفل" className="grid h-10 w-10 place-items-center rounded hover:bg-paper">
                        <FiX size={22} />
                    </button>
                </div>

                <div className="grid gap-4 p-6 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                        <label className="label" htmlFor="f-title">العنوان</label>
                        <input id="f-title" required value={form.title} onChange={set("title")} className="field" />
                    </div>
                    <div>
                        <label className="label" htmlFor="f-author">المؤلف</label>
                        <input id="f-author" required value={form.author} onChange={set("author")} className="field" />
                    </div>
                    <div>
                        <label className="label" htmlFor="f-transl">المترجم</label>
                        <input id="f-transl" value={form.transl} onChange={set("transl")} className="field" placeholder="لو الكتاب مترجم" />
                    </div>
                    <div>
                        <label className="label" htmlFor="f-cat">التصنيف</label>
                        <select id="f-cat" value={form.category} onChange={set("category")} className="field">
                            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
                        </select>
                    </div>
                    <div>
                        <label className="label" htmlFor="f-type">النوع</label>
                        <select id="f-type" value={form.type} onChange={set("type")} className="field">
                            {BOOK_TYPES.map((t) => <option key={t}>{t}</option>)}
                        </select>
                    </div>
                    <div>
                        <label className="label" htmlFor="f-price">السعر بالجنيه</label>
                        <input id="f-price" type="number" inputMode="numeric" min="1" required value={form.price} onChange={set("price")} className="field" />
                    </div>
                    <div>
                        <label className="label" htmlFor="f-pages">عدد الصفحات</label>
                        <input id="f-pages" inputMode="numeric" value={form.HPaper} onChange={set("HPaper")} className="field" />
                    </div>
                    <div>
                        <label className="label" htmlFor="f-status">الحالة</label>
                        <select id="f-status" value={form.status} onChange={set("status")} className="field">
                            <option value="available">متاح</option>
                            <option value="sold">اتباع</option>
                        </select>
                    </div>
                    <div>
                        <label className="label" htmlFor="f-order">مكانه في الترتيب</label>
                        <select id="f-order" value={sold ? 0 : form.order} onChange={set("order")} disabled={sold} className="field">
                            {sold && <option value={0}>الكتب المباعة بتنزل آخر القايمة</option>}
                            {ORDERS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                        </select>
                    </div>
                    <div className="sm:col-span-2">
                        <label className="label" htmlFor="f-desc">وصف الكتاب</label>
                        <textarea id="f-desc" rows={5} value={form.description} onChange={set("description")} className="field" placeholder="حالة النسخة، الطبعة، أي ملاحظة" />
                    </div>

                    <div className="sm:col-span-2">
                        <span className="label">الصور (أول صورة هي الغلاف)</span>
                        <div className="flex flex-wrap gap-3">
                            {existing.map((src) => (
                                <Thumb key={src} src={thumb160(src)} onRemove={() => setExisting((l) => l.filter((x) => x !== src))} />
                            ))}
                            {files.map((f) => (
                                <Thumb
                                    key={f.url}
                                    src={f.url}
                                    isNew
                                    onRemove={() => {
                                        URL.revokeObjectURL(f.url);
                                        setFiles((l) => l.filter((x) => x !== f));
                                    }}
                                />
                            ))}
                            <label className="grid h-28 w-20 cursor-pointer place-items-center rounded-sm border-2 border-dashed border-line text-muted hover:border-nile hover:text-nile">
                                <FiUpload size={22} aria-hidden />
                                <span className="sr-only">ضيف صور</span>
                                <input type="file" accept="image/*" multiple onChange={addFiles} className="sr-only" />
                            </label>
                        </div>
                    </div>
                </div>

                <div className="sticky bottom-0 flex gap-3 border-t border-line bg-sheet px-6 py-4">
                    <button type="submit" disabled={busy} className="btn-primary flex-1 py-3">
                        {busy ? (files.length ? "بنرفع الصور…" : "بنحفظ…") : book ? "احفظ التعديلات" : "ضيف الكتاب"}
                    </button>
                    <button type="button" onClick={onClose} disabled={busy} className="btn-quiet">
                        إلغاء
                    </button>
                </div>
            </form>
        </div>
    );
}

function thumb160(src) {
    return src.includes("/upload/") ? src.replace("/upload/", "/upload/c_limit,w_160/") : src;
}

function Thumb({ src, onRemove, isNew }) {
    return (
        <div className="relative h-28 w-20">
            <img src={src} alt="" className="h-full w-full rounded-sm object-cover" />
            {isNew && <span className="absolute bottom-1 right-1 rounded-sm bg-ochre px-1 text-[10px] font-bold">جديدة</span>}
            <button
                type="button"
                onClick={onRemove}
                aria-label="شيل الصورة"
                className="absolute -left-2 -top-2 grid h-7 w-7 place-items-center rounded-full bg-stamp text-sheet shadow"
            >
                <FiX size={14} />
            </button>
        </div>
    );
}
