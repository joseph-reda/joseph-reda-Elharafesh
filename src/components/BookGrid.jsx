// src/components/BookGrid.jsx
// بيعرض الكتب على دفعات، ويحمّل الدفعة اللي بعدها لما توصل لآخر الصفحة.
import { useEffect, useRef, useState } from "react";
import BookCard from "./BookCard";

const PAGE = 24;

export default function BookGrid({ books, empty = "مفيش كتب هنا دلوقتي.", paginate = true }) {
    const [shown, setShown] = useState(PAGE);
    const sentinel = useRef(null);
    const visible = paginate ? books.slice(0, shown) : books;
    const hasMore = paginate && shown < books.length;

    // لو القائمة اتغيرت (تصنيف تاني مثلاً) نرجع للدفعة الأولى
    useEffect(() => setShown(PAGE), [books]);

    useEffect(() => {
        if (!hasMore || !sentinel.current) return;
        const io = new IntersectionObserver(
            (entries) => entries[0].isIntersecting && setShown((n) => n + PAGE),
            { rootMargin: "600px 0px" }
        );
        io.observe(sentinel.current);
        return () => io.disconnect();
    }, [hasMore, shown]);

    if (!books.length) {
        return <p className="py-16 text-center text-muted">{empty}</p>;
    }

    return (
        <>
            <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                {visible.map((book, i) => (
                    <BookCard key={book.id} book={book} eager={i < 4} />
                ))}
            </div>
            {hasMore && (
                <div ref={sentinel} className="py-10 text-center">
                    <button type="button" className="btn-quiet" onClick={() => setShown((n) => n + PAGE)}>
                        اعرض كتب أكتر
                    </button>
                </div>
            )}
        </>
    );
}
