// src/pages/admin/ManageBooks.jsx
import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import toast from "react-hot-toast";
import { FiPlus, FiSearch, FiLogOut, FiEdit2, FiTrash2, FiExternalLink } from "react-icons/fi";
import { useBooks, useBookMutations, searchBooks } from "../../services/books";
import { thumb } from "../../services/cloudinary";
import { useAuth } from "../../context/AuthContext";
import { Loading, ErrorState } from "../../components/States";
import BookForm from "../../components/admin/BookForm";
import { CATEGORIES, STORE } from "../../config";

const FILTERS = [
    ["all", "الكل"],
    ["available", "متاح"],
    ["sold", "اتباع"],
];

export default function ManageBooks() {
    const { data: books = [], isLoading, error, refetch } = useBooks();
    const { setStatus, destroy } = useBookMutations();
    const { logout, user } = useAuth();
    const [params, setParams] = useSearchParams();
    const [q, setQ] = useState("");
    const [status, setStatusFilter] = useState("all");
    const [category, setCategory] = useState("");
    const [editing, setEditing] = useState(null); // null = مقفول، {} = كتاب جديد

    // فتح التعديل مباشرة من صفحة الكتاب (?edit=id)
    useEffect(() => {
        const id = params.get("edit");
        if (id && books.length) {
            const book = books.find((b) => b.id === id);
            if (book) setEditing(book);
            params.delete("edit");
            setParams(params, { replace: true });
        }
    }, [params, books, setParams]);

    const list = useMemo(() => {
        let out = q.trim() ? searchBooks(books, q).concat(books.filter((b) => b.id.includes(q.trim()))) : books;
        out = [...new Map(out.map((b) => [b.id, b])).values()];
        if (status !== "all") out = out.filter((b) => b.status === status);
        if (category) out = out.filter((b) => b.category === category);
        return [...out].sort((a, b) => b.createdAt - a.createdAt);
    }, [books, q, status, category]);

    const stats = useMemo(
        () => ({ total: books.length, available: books.filter((b) => b.status === "available").length }),
        [books]
    );

    const toggleSold = (book) => {
        const next = book.status === "sold" ? "available" : "sold";
        setStatus.mutate(
            { book, status: next },
            {
                onSuccess: () => toast.success(next === "sold" ? `«${book.title}» اتعلّم إنه اتباع` : `«${book.title}» رجع متاح`),
                onError: () => toast.error("الحالة ما اتغيرتش. اتأكد إنك داخل بحساب الأدمن."),
            }
        );
    };

    const del = (book) => {
        if (!window.confirm(`تمسح «${book.title}» نهائي؟ المسح ما بيرجعش.`)) return;
        destroy.mutate(book.id, {
            onSuccess: () => toast.success(`«${book.title}» اتمسح`),
            onError: () => toast.error("الكتاب ما اتمسحش."),
        });
    };

    return (
        <div className="min-h-screen bg-paper">
            <header className="border-b border-line bg-sheet">
                <div className="mx-auto flex max-w-shelf items-center gap-4 px-4 py-3">
                    <Link to="/" className="font-display text-3xl text-nile">{STORE.name}</Link>
                    <span className="text-muted">لوحة الكتب</span>
                    <span className="mr-auto hidden text-sm text-muted sm:inline">{user?.email}</span>
                    <button type="button" onClick={logout} className="btn-quiet px-3 py-2 text-sm">
                        <FiLogOut aria-hidden /> خروج
                    </button>
                </div>
            </header>

            <main className="mx-auto max-w-shelf px-4 py-8">
                <div className="flex flex-wrap items-end justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold">الكتب</h1>
                        {!isLoading && (
                            <p className="text-sm text-muted">
                                {stats.total} كتاب، منهم {stats.available} متاح
                            </p>
                        )}
                    </div>
                    <button type="button" onClick={() => setEditing({})} className="btn-primary">
                        <FiPlus aria-hidden /> كتاب جديد
                    </button>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                    <div className="relative min-w-60 flex-1">
                        <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" aria-hidden />
                        <input
                            type="search"
                            value={q}
                            onChange={(e) => setQ(e.target.value)}
                            placeholder="العنوان أو المؤلف أو الكود"
                            aria-label="ابحث في الكتب"
                            className="field pl-9"
                        />
                    </div>
                    <div className="flex overflow-hidden rounded-md border border-line" role="group" aria-label="الحالة">
                        {FILTERS.map(([v, l]) => (
                            <button
                                key={v}
                                type="button"
                                aria-pressed={status === v}
                                onClick={() => setStatusFilter(v)}
                                className={`px-4 py-2 text-sm ${status === v ? "bg-nile text-sheet" : "bg-sheet hover:bg-paper"}`}
                            >
                                {l}
                            </button>
                        ))}
                    </div>
                    <select value={category} onChange={(e) => setCategory(e.target.value)} className="field w-auto" aria-label="التصنيف">
                        <option value="">كل التصنيفات</option>
                        {CATEGORIES.map((c) => (
                            <option key={c}>{c}</option>
                        ))}
                    </select>
                </div>

                <div className="mt-6">
                    {isLoading ? (
                        <Loading />
                    ) : error ? (
                        <ErrorState onRetry={refetch} />
                    ) : list.length === 0 ? (
                        <p className="py-16 text-center text-muted">مفيش كتب بالبحث ده.</p>
                    ) : (
                        <ul className="divide-y divide-line overflow-hidden rounded-sm border border-line bg-sheet">
                            {list.map((b) => {
                                const sold = b.status === "sold";
                                return (
                                    <li key={b.id} className="flex flex-wrap items-center gap-4 p-3 sm:flex-nowrap">
                                        <img
                                            src={b.images[0] ? thumb(b.images[0], 120) : "/placeholder.svg"}
                                            alt=""
                                            className={`h-20 w-14 shrink-0 rounded-sm object-cover ${sold ? "grayscale opacity-60" : ""}`}
                                            loading="lazy"
                                        />
                                        <div className="min-w-0 flex-1">
                                            <p className="truncate font-bold">{b.title}</p>
                                            <p className="truncate text-sm text-muted">
                                                {b.author} · {b.category} · {b.price} ج.م · ترتيب {b.order}
                                            </p>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() => toggleSold(b)}
                                            disabled={setStatus.isPending}
                                            className={`btn min-w-24 px-3 py-1.5 text-sm ${
                                                sold ? "bg-stamp/10 text-stamp hover:bg-stamp/20" : "bg-nile-soft text-nile hover:bg-nile/20"
                                            }`}
                                            title={sold ? "دوس عشان يرجع متاح" : "دوس لما يتباع"}
                                        >
                                            {sold ? "اتباع" : "متاح"}
                                        </button>
                                        <div className="flex gap-1">
                                            <Link to={`/book/${b.id}`} target="_blank" className="grid h-9 w-9 place-items-center rounded hover:bg-paper" aria-label={`افتح ${b.title} في الموقع`}>
                                                <FiExternalLink aria-hidden />
                                            </Link>
                                            <button type="button" onClick={() => setEditing(b)} className="grid h-9 w-9 place-items-center rounded hover:bg-paper" aria-label={`عدّل ${b.title}`}>
                                                <FiEdit2 aria-hidden />
                                            </button>
                                            <button type="button" onClick={() => del(b)} className="grid h-9 w-9 place-items-center rounded text-stamp hover:bg-stamp/10" aria-label={`امسح ${b.title}`}>
                                                <FiTrash2 aria-hidden />
                                            </button>
                                        </div>
                                    </li>
                                );
                            })}
                        </ul>
                    )}
                </div>
            </main>

            {editing && <BookForm book={editing.id ? editing : null} onClose={() => setEditing(null)} />}
        </div>
    );
}
