// src/pages/Category.jsx
import { useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { useBooks } from "../services/books";
import BookGrid from "../components/BookGrid";
import CategoryTabs from "../components/CategoryTabs";
import { Loading, ErrorState } from "../components/States";
import { CATEGORIES, BOOK_TYPES } from "../config";
import NotFound from "./NotFound";

export default function Category() {
    const { name } = useParams();
    const category = name ? decodeURIComponent(name) : null;
    const { data: books = [], isLoading, error, refetch } = useBooks();
    const [showSold, setShowSold] = useState(false);
    const [type, setType] = useState("");

    const list = useMemo(
        () =>
            books.filter(
                (b) =>
                    (!category || b.category === category) &&
                    (showSold || b.status === "available") &&
                    (!type || b.type === type)
            ),
        [books, category, showSold, type]
    );

    const counts = useMemo(
        () =>
            Object.fromEntries(
                CATEGORIES.map((c) => [c, books.filter((b) => b.category === c && b.status === "available").length])
            ),
        [books]
    );

    if (category && category !== "all" && !CATEGORIES.includes(category)) return <NotFound />;

    return (
        <div className="mx-auto max-w-shelf px-4 pt-10">
            <h1 className="font-display text-5xl text-nile">{category && category !== "all" ? category : "كل الكتب"}</h1>

            <div className="mt-6 space-y-4">
                <CategoryTabs counts={isLoading ? {} : counts} />
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
                    <label className="flex items-center gap-2">
                        <span className="text-muted">النوع</span>
                        <select value={type} onChange={(e) => setType(e.target.value)} className="field w-auto py-1.5">
                            <option value="">الكل</option>
                            {BOOK_TYPES.map((t) => (
                                <option key={t}>{t}</option>
                            ))}
                        </select>
                    </label>
                    <label className="flex cursor-pointer items-center gap-2">
                        <input
                            type="checkbox"
                            checked={showSold}
                            onChange={(e) => setShowSold(e.target.checked)}
                            className="h-4 w-4 accent-nile"
                        />
                        اعرض الكتب اللي اتباعت كمان
                    </label>
                    {!isLoading && <span className="text-muted">{list.length} كتاب</span>}
                </div>
            </div>

            <div className="mt-8">
                {isLoading ? <Loading /> : error ? <ErrorState onRetry={refetch} /> : <BookGrid books={list} />}
            </div>
        </div>
    );
}
