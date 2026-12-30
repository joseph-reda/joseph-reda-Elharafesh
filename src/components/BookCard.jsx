// src/components/BookCard.jsx
import { Link } from "react-router-dom";
import { FiPlus, FiCheck } from "react-icons/fi";
import { useCart } from "../context/CartContext";
import { thumb } from "../services/cloudinary";

export default function BookCard({ book, eager = false }) {
    const { has, toggle } = useCart();
    const sold = book.status === "sold";
    const inCart = has(book.id);
    const cover = book.images[0];

    return (
        <article className="group relative flex flex-col">
            <Link
                to={`/book/${book.id}`}
                className="relative block aspect-[3/4] overflow-hidden rounded-sm bg-nile-soft shadow-[0_1px_0_#CFCBC0,0_8px_16px_-12px_rgba(23,35,30,.45)]"
            >
                <img
                    src={cover ? thumb(cover, 480) : "/placeholder.svg"}
                    alt={`غلاف ${book.title}`}
                    loading={eager ? "eager" : "lazy"}
                    decoding="async"
                    className={`h-full w-full object-cover transition duration-300 group-hover:scale-[1.03] ${
                        sold ? "grayscale-[.85] opacity-70" : ""
                    }`}
                />
                {sold && (
                    <span className="absolute inset-0 grid place-items-center">
                        <span className="stamp">اتباع</span>
                    </span>
                )}
                {book.images.length > 1 && !sold && (
                    <span className="absolute bottom-2 right-2 rounded-sm bg-ink/75 px-1.5 text-xs text-sheet">
                        {book.images.length} صور
                    </span>
                )}
            </Link>

            <div className="flex flex-1 flex-col pt-3">
                <h3 className="line-clamp-2 font-bold leading-snug">
                    <Link to={`/book/${book.id}`} className="hover:text-nile">
                        {book.title}
                    </Link>
                </h3>
                <p className="mt-0.5 line-clamp-1 text-sm text-muted">{book.author}</p>
                <div className="mt-auto flex items-center justify-between gap-2 pt-3">
                    {sold ? (
                        <span className="text-sm text-muted line-through">{book.price} ج.م</span>
                    ) : (
                        <span className="price-tag">{book.price} ج.م</span>
                    )}
                    {!sold && (
                        <button
                            type="button"
                            onClick={() => toggle(book)}
                            aria-pressed={inCart}
                            aria-label={inCart ? `شيل ${book.title} من الحجز` : `احجز ${book.title}`}
                            className={`grid h-9 w-9 place-items-center rounded-full border transition-colors ${
                                inCart ? "border-nile bg-nile text-sheet" : "border-line text-ink hover:border-nile hover:text-nile"
                            }`}
                        >
                            {inCart ? <FiCheck size={18} /> : <FiPlus size={18} />}
                        </button>
                    )}
                </div>
            </div>
        </article>
    );
}
