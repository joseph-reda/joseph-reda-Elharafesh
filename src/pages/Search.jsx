// src/pages/Search.jsx
// النتايج بتتحسب من الرابط (?q=) فتقدر تعمل refresh أو تبعت الرابط لحد.
import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { useBooks, searchBooks } from "../services/books";
import BookGrid from "../components/BookGrid";
import { Loading, ErrorState } from "../components/States";

export default function Search() {
    const [params] = useSearchParams();
    const q = params.get("q") || "";
    const { data: books = [], isLoading, error, refetch } = useBooks();
    const results = useMemo(() => searchBooks(books, q), [books, q]);

    return (
        <div className="mx-auto max-w-shelf px-4 pt-10">
            <h1 className="text-2xl font-bold">
                نتايج البحث عن «{q}»
                {!isLoading && <span className="mr-2 text-base font-normal text-muted">{results.length} كتاب</span>}
            </h1>
            <div className="mt-8">
                {isLoading ? (
                    <Loading />
                ) : error ? (
                    <ErrorState onRetry={refetch} />
                ) : (
                    <BookGrid
                        books={results}
                        empty="مفيش كتاب بالاسم ده. جرّب جزء من العنوان، أو اسم المؤلف بس."
                    />
                )}
            </div>
        </div>
    );
}
