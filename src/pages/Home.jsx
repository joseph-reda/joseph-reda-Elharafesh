// src/pages/Home.jsx
import { Link } from "react-router-dom";
import { useMemo } from "react";
import { useBooks, byNewest } from "../services/books";
import { thumb } from "../services/cloudinary";
import BookGrid from "../components/BookGrid";
import { Loading, ErrorState } from "../components/States";
import { CATEGORIES, STORE } from "../config";

function Hero({ available, covers }) {
    return (
        <section className="mx-auto grid max-w-shelf items-center gap-10 overflow-x-clip px-4 pb-14 pt-10 md:grid-cols-[1.1fr_1fr] md:pt-16">
            <div>
                <h1 className="font-display text-6xl leading-[1.15] text-nile md:text-8xl">الحرافيش</h1>
                <p className="mt-4 max-w-md text-lg text-ink/85 md:text-xl">
                    كتب مستعملة ونادرة، عربي ومترجم. من كل كتاب نسخة واحدة، فاللي يعجبك احجزه قبل ما يمشي.
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-3">
                    <Link to="/category" className="btn-primary px-6 py-3 text-lg">
                        تصفّح الكتب
                    </Link>
                    {available > 0 && <span className="text-muted">{available} كتاب متاح دلوقتي</span>}
                </div>
            </div>

            {covers.length > 0 && (
                <div className="relative mx-auto h-72 w-full max-w-sm md:h-96" aria-hidden>
                    {covers.map((b, i) => (
                        <img
                            key={b.id}
                            src={thumb(b.images[0], 400)}
                            alt=""
                            className="absolute top-0 h-full w-[56%] rounded-sm object-cover shadow-[0_24px_40px_-24px_rgba(23,35,30,.8)]"
                            style={{
                                right: `${i * 22}%`,
                                transform: `rotate(${[-6, 2, 8][i]}deg) translateY(${[10, 0, 16][i]}px)`,
                                zIndex: 3 - i,
                            }}
                        />
                    ))}
                </div>
            )}
        </section>
    );
}

const steps = [
    { title: "اختار كتبك", text: "دوس على علامة + جنب الكتاب عشان يتضاف لقايمة الحجز." },
    { title: "ابعت الحجز على واتساب", text: "من صفحة الحجز، الرسالة بتتكتب لوحدها بأسماء الكتب والإجمالي." },
    {
        title: "ادفع واستلم",
        text: `فودافون كاش أو إنستاباي، والاستلام يوم ${STORE.marketDay} في ${STORE.market} أو بالبريد من ${STORE.shippingFrom} جنيه.`,
    },
];

export default function Home() {
    const { data: books = [], isLoading, error, refetch } = useBooks();

    const { latest, available, covers, counts } = useMemo(() => {
        const avail = books.filter((b) => b.status === "available");
        const newest = [...avail].sort(byNewest);
        const counts = Object.fromEntries(CATEGORIES.map((c) => [c, avail.filter((b) => b.category === c).length]));
        return {
            latest: newest.slice(0, 10),
            available: avail.length,
            covers: newest.filter((b) => b.images.length).slice(0, 3),
            counts,
        };
    }, [books]);

    return (
        <>
            <Hero available={available} covers={covers} />

            <section className="border-y border-line bg-sheet">
                <ol className="mx-auto grid max-w-shelf gap-6 px-4 py-8 md:grid-cols-3">
                    {steps.map((s, i) => (
                        <li key={s.title} className="flex gap-4">
                            <span className="font-display text-4xl leading-none text-ochre">{i + 1}</span>
                            <div>
                                <p className="font-bold">{s.title}</p>
                                <p className="mt-1 text-sm text-muted">{s.text}</p>
                            </div>
                        </li>
                    ))}
                </ol>
            </section>

            <section className="mx-auto max-w-shelf px-4 pt-14" aria-labelledby="latest">
                <div className="mb-6 flex items-end justify-between gap-4">
                    <h2 id="latest" className="font-display text-4xl text-nile">
                        وصل جديد
                    </h2>
                    <Link to="/category" className="text-sm font-medium text-nile underline-offset-4 hover:underline">
                        كل الكتب
                    </Link>
                </div>
                {isLoading ? (
                    <Loading />
                ) : error ? (
                    <ErrorState onRetry={refetch} />
                ) : (
                    <BookGrid books={latest} paginate={false} empty="مفيش كتب متاحة دلوقتي. الكتب الجديدة بتنزل من الأحد للخميس 9 بالليل." />
                )}
            </section>

            {!isLoading && !error && (
                <section className="mx-auto max-w-shelf px-4 pt-16" aria-labelledby="shelves">
                    <h2 id="shelves" className="mb-6 font-display text-4xl text-nile">
                        الرفوف
                    </h2>
                    <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                        {CATEGORIES.map((c) => (
                            <Link
                                key={c}
                                to={`/category/${encodeURIComponent(c)}`}
                                className="flex min-h-28 flex-col justify-between rounded-sm border-r-[6px] border-nile bg-sheet p-4 transition-colors hover:bg-nile-soft"
                            >
                                <span className="text-lg font-bold">{c}</span>
                                <span className="text-sm text-muted">{counts[c]} كتاب متاح</span>
                            </Link>
                        ))}
                    </div>
                </section>
            )}
        </>
    );
}
