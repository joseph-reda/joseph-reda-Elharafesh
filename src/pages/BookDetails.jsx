// src/pages/BookDetails.jsx
import { Link, useParams } from "react-router-dom";
import { useMemo } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { FiPlus, FiCheck, FiEdit2 } from "react-icons/fi";
import { useBook, useBooks } from "../services/books";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import BookGallery from "../components/BookGallery";
import BookCard from "../components/BookCard";
import { Loading, ErrorState } from "../components/States";
import { whatsappLink } from "../config";
import NotFound from "./NotFound";

export default function BookDetails() {
    const { id } = useParams();
    const single = useBook(id);
    const list = useBooks();
    const books = useMemo(() => list.data || [], [list.data]);
    // الكتاب من طلبه هو، أو من القائمة لو اتحملت الأول
    const book = single.data || books.find((b) => b.id === id) || null;
    // القائمة فيها كل الكتب، فلو اتحملت والكتاب مش فيها يبقى مش موجود
    const isLoading = !book && (list.isLoading || (single.isLoading && !list.data));
    const error = !book && single.error && list.error;
    const refetch = () => {
        single.refetch();
        list.refetch();
    };
    const { has, toggle } = useCart();
    const { isAdmin } = useAuth();

    const related = useMemo(() => {
        if (!book) return [];
        return books
            .filter((b) => b.id !== book.id && b.status === "available" && (b.author === book.author || b.category === book.category))
            .sort((a, b) => (b.author === book.author) - (a.author === book.author))
            .slice(0, 5);
    }, [books, book]);

    if (isLoading && !book) return <Loading label="بنجيب الكتاب" />;
    if (error && !book) return <ErrorState onRetry={refetch} />;
    if (!book) return <NotFound />;

    const sold = book.status === "sold";
    const inCart = has(book.id);
    const message = `أهلاً مكتبة الحرافيش، عايز أحجز:\n${book.title} - ${book.author}\n${book.price} ج.م\n${window.location.origin}/book/${book.id}`;

    const facts = [
        ["المؤلف", book.author],
        ["الترجمة", book.transl],
        ["النوع", book.type],
        ["التصنيف", book.category],
        ["عدد الصفحات", book.HPaper],
    ].filter(([, v]) => v);

    return (
        <div className="mx-auto max-w-shelf px-4 pt-8">
            <nav aria-label="مكانك" className="mb-6 text-sm text-muted">
                <Link to="/category" className="hover:text-ink">الكتب</Link>
                {book.category && (
                    <>
                        <span className="mx-2">/</span>
                        <Link to={`/category/${encodeURIComponent(book.category)}`} className="hover:text-ink">
                            {book.category}
                        </Link>
                    </>
                )}
            </nav>

            <div className="grid gap-10 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
                <BookGallery images={book.images} title={book.title} sold={sold} />

                <div className="max-w-xl">
                    <h1 className="text-3xl font-bold leading-snug md:text-4xl">{book.title}</h1>
                    <p className="mt-2 text-lg text-muted">{book.author}</p>

                    <div className="mt-6 flex items-center gap-4">
                        {sold ? (
                            <span className="text-lg text-muted line-through">{book.price} ج.م</span>
                        ) : (
                            <span className="price-tag text-2xl">{book.price} ج.م</span>
                        )}
                        {!sold && <span className="text-sm text-muted">نسخة واحدة</span>}
                    </div>

                    {!sold && (
                        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                            <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className="btn-whatsapp flex-1 py-3 text-lg">
                                <FaWhatsapp size={22} aria-hidden /> احجزه على واتساب
                            </a>
                            <button type="button" onClick={() => toggle(book)} aria-pressed={inCart} className="btn-quiet flex-1 py-3">
                                {inCart ? <FiCheck aria-hidden /> : <FiPlus aria-hidden />}
                                {inCart ? "في قايمة الحجز" : "ضيفه لقايمة الحجز"}
                            </button>
                        </div>
                    )}
                    {sold && (
                        <p className="mt-6 text-muted">الكتاب ده اتباع. ابعتلنا على واتساب لو عايزنا ندوّرلك على نسخة تانية.</p>
                    )}

                    <dl className="mt-8 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 border-t border-line pt-6 text-sm">
                        {facts.map(([k, v]) => (
                            <div key={k} className="contents">
                                <dt className="text-muted">{k}</dt>
                                <dd>{v}</dd>
                            </div>
                        ))}
                    </dl>

                    {book.description && (
                        <div className="mt-8 border-t border-line pt-6">
                            <h2 className="mb-2 font-bold">عن الكتاب</h2>
                            <p className="whitespace-pre-line leading-8 text-ink/90">{book.description}</p>
                        </div>
                    )}

                    {isAdmin && (
                        <Link to={`/admin/manage-books?edit=${book.id}`} className="btn-quiet mt-8">
                            <FiEdit2 aria-hidden /> عدّل الكتاب
                        </Link>
                    )}
                </div>
            </div>

            {related.length > 0 && (
                <section className="mt-16" aria-labelledby="related">
                    <h2 id="related" className="mb-6 font-display text-3xl text-nile">
                        على نفس الرف
                    </h2>
                    <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
                        {related.map((b) => (
                            <BookCard key={b.id} book={b} />
                        ))}
                    </div>
                </section>
            )}
        </div>
    );
}
