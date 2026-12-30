// src/pages/Cart.jsx
import { Link } from "react-router-dom";
import { useMemo } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { FiX } from "react-icons/fi";
import { useCart } from "../context/CartContext";
import { useBooks } from "../services/books";
import { thumb } from "../services/cloudinary";
import { Loading } from "../components/States";
import { STORE, whatsappLink } from "../config";

export default function Cart() {
    const { ids, remove, clear } = useCart();
    const { data: books = [], isLoading } = useBooks();

    // السعر والحالة من القاعدة دايماً، مش من نسخة قديمة
    const { items, gone } = useMemo(() => {
        const map = new Map(books.map((b) => [b.id, b]));
        const items = [];
        const gone = [];
        ids.forEach((id) => {
            const b = map.get(id);
            if (!b) gone.push(id);
            else if (b.status === "sold") gone.push(b);
            else items.push(b);
        });
        return { items, gone };
    }, [books, ids]);

    const total = items.reduce((s, b) => s + b.price, 0);
    const origin = window.location.origin;
    const message = [
        "أهلاً مكتبة الحرافيش، عايز أحجز الكتب دي:",
        "",
        ...items.map((b, i) => `${i + 1}. ${b.title} - ${b.author} (${b.price} ج.م)\n${origin}/book/${b.id}`),
        "",
        `الإجمالي: ${total} ج.م (من غير الشحن)`,
    ].join("\n");

    if (isLoading && ids.length) return <Loading label="بنجهّز الحجز" />;

    if (!ids.length) {
        return (
            <div className="mx-auto max-w-md px-4 py-24 text-center">
                <h1 className="font-display text-5xl text-nile">قايمة الحجز فاضية</h1>
                <p className="mt-4 text-muted">دوس على + جنب أي كتاب عشان يتضاف هنا، وبعدين ابعت الحجز كله في رسالة واحدة.</p>
                <Link to="/category" className="btn-primary mt-6">
                    تصفّح الكتب
                </Link>
            </div>
        );
    }

    return (
        <div className="mx-auto max-w-shelf px-4 pt-10">
            <h1 className="font-display text-5xl text-nile">قايمة الحجز</h1>

            <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_22rem]">
                <div>
                    {gone.length > 0 && (
                        <div role="status" className="mb-6 flex items-center justify-between gap-4 rounded-sm border border-stamp/40 bg-stamp/5 px-4 py-3 text-sm">
                            <span>
                                {gone.length === 1 ? "كتاب من الحجز اتباع" : `${gone.length} كتب من الحجز اتباعوا`} قبل ما تبعت.
                            </span>
                            <button type="button" className="font-medium text-stamp underline" onClick={() => gone.forEach((g) => remove(g.id || g))}>
                                شيلهم
                            </button>
                        </div>
                    )}

                    <ul className="divide-y divide-line border-y border-line">
                        {[...items, ...gone.filter((g) => g.id)].map((b) => {
                            const sold = b.status === "sold";
                            return (
                                <li key={b.id} className="flex gap-4 py-4">
                                    <Link to={`/book/${b.id}`} className="shrink-0">
                                        <img
                                            src={b.images[0] ? thumb(b.images[0], 160) : "/placeholder.svg"}
                                            alt=""
                                            className={`h-28 w-20 rounded-sm object-cover ${sold ? "grayscale opacity-60" : ""}`}
                                        />
                                    </Link>
                                    <div className="flex flex-1 flex-col">
                                        <Link to={`/book/${b.id}`} className="font-bold hover:text-nile">
                                            {b.title}
                                        </Link>
                                        <span className="text-sm text-muted">{b.author}</span>
                                        <span className="mt-auto">
                                            {sold ? <span className="text-sm text-stamp">اتباع</span> : <span className="price-tag">{b.price} ج.م</span>}
                                        </span>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => remove(b.id)}
                                        aria-label={`شيل ${b.title}`}
                                        className="grid h-10 w-10 place-items-center self-start rounded-full text-muted hover:bg-paper hover:text-ink"
                                    >
                                        <FiX size={20} />
                                    </button>
                                </li>
                            );
                        })}
                    </ul>
                </div>

                <aside className="h-fit rounded-sm bg-sheet p-6 lg:sticky lg:top-24">
                    <div className="flex items-baseline justify-between">
                        <span className="text-muted">{items.length} كتاب</span>
                        <span className="text-3xl font-bold">{total} ج.م</span>
                    </div>
                    <p className="mt-2 text-sm text-muted">
                        الشحن بالبريد من {STORE.shippingFrom} جنيه حسب الوزن، أو استلم ببلاش يوم {STORE.marketDay} في {STORE.market}.
                    </p>
                    <a
                        href={items.length ? whatsappLink(message) : undefined}
                        aria-disabled={!items.length}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`btn-whatsapp mt-6 w-full py-3 text-lg ${items.length ? "" : "pointer-events-none opacity-50"}`}
                    >
                        <FaWhatsapp size={22} aria-hidden /> ابعت الحجز على واتساب
                    </a>
                    <button type="button" onClick={clear} className="mt-3 w-full py-2 text-sm text-muted hover:text-ink">
                        فضّي القايمة
                    </button>
                </aside>
            </div>
        </div>
    );
}
