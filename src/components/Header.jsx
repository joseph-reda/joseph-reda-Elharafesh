// src/components/Header.jsx
// شريط واحد ثابت فيه الشعار والتنقل والبحث، بدل شريطين كانوا بيغطوا على بعض.
import { useEffect, useState } from "react";
import { Link, NavLink, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { FiSearch, FiShoppingBag, FiMenu, FiX } from "react-icons/fi";
import { useCart } from "../context/CartContext";
import { STORE } from "../config";

const links = [
    { to: "/", label: "الرئيسية", end: true },
    { to: "/category", label: "كل الكتب" },
    { to: "/contact", label: "إزاي تحجز" },
];

function SearchForm({ className = "", onDone }) {
    const navigate = useNavigate();
    const [params] = useSearchParams();
    const [q, setQ] = useState(params.get("q") || "");

    const submit = (e) => {
        e.preventDefault();
        const term = q.trim();
        if (!term) return;
        navigate(`/search?q=${encodeURIComponent(term)}`);
        onDone?.();
    };

    return (
        <form onSubmit={submit} role="search" className={`relative ${className}`}>
            <label htmlFor="site-search" className="sr-only">
                ابحث عن كتاب
            </label>
            <input
                id="site-search"
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="اسم الكتاب أو المؤلف"
                className="field h-11 pl-11"
                enterKeyHint="search"
            />
            <button
                type="submit"
                aria-label="ابحث"
                className="absolute left-1 top-1 grid h-9 w-9 place-items-center rounded text-muted hover:text-nile"
            >
                <FiSearch size={20} />
            </button>
        </form>
    );
}

export default function Header() {
    const { count } = useCart();
    const [open, setOpen] = useState(false);
    const { pathname } = useLocation();

    useEffect(() => setOpen(false), [pathname]);

    const navClass = ({ isActive }) =>
        `px-1 py-1 border-b-2 transition-colors ${
            isActive ? "border-ochre text-ink font-medium" : "border-transparent text-muted hover:text-ink"
        }`;

    return (
        <header className="sticky top-0 z-40 border-b border-line bg-sheet/95 backdrop-blur">
            <div className="mx-auto flex max-w-shelf items-center gap-4 px-4 py-2.5 md:gap-8">
                <Link to="/" className="flex shrink-0 items-center gap-2.5" aria-label={STORE.fullName}>
                    <img src="/logo.jpeg" alt="" className="h-10 w-10 rounded-full border border-line" />
                    <span className="font-display text-3xl leading-none text-nile">{STORE.name}</span>
                </Link>

                <nav aria-label="القائمة" className="hidden items-center gap-6 md:flex">
                    {links.map((l) => (
                        <NavLink key={l.to} to={l.to} end={l.end} className={navClass}>
                            {l.label}
                        </NavLink>
                    ))}
                </nav>

                <SearchForm className="hidden flex-1 md:block md:max-w-md md:mr-auto" />

                <div className="mr-auto flex items-center gap-1 md:mr-0">
                    <Link
                        to="/cart"
                        className="relative grid h-11 w-11 place-items-center rounded-md text-ink hover:bg-paper"
                        aria-label={count ? `الحجز: ${count} كتاب` : "الحجز"}
                    >
                        <FiShoppingBag size={22} />
                        {count > 0 && (
                            <span className="absolute right-1 top-1 grid h-5 min-w-5 place-items-center rounded-full bg-ochre px-1 text-xs font-bold text-ink">
                                {count}
                            </span>
                        )}
                    </Link>
                    <button
                        type="button"
                        onClick={() => setOpen((v) => !v)}
                        className="grid h-11 w-11 place-items-center rounded-md hover:bg-paper md:hidden"
                        aria-expanded={open}
                        aria-controls="mobile-menu"
                        aria-label={open ? "اقفل القائمة" : "افتح القائمة"}
                    >
                        {open ? <FiX size={22} /> : <FiMenu size={22} />}
                    </button>
                </div>
            </div>

            <div className="px-4 pb-3 md:hidden">
                <SearchForm />
            </div>

            {open && (
                <nav id="mobile-menu" aria-label="القائمة" className="border-t border-line px-4 py-2 md:hidden">
                    {links.map((l) => (
                        <NavLink
                            key={l.to}
                            to={l.to}
                            end={l.end}
                            className={({ isActive }) =>
                                `block rounded px-2 py-3 ${isActive ? "bg-nile-soft font-medium text-nile" : "text-ink"}`
                            }
                        >
                            {l.label}
                        </NavLink>
                    ))}
                </nav>
            )}
        </header>
    );
}
