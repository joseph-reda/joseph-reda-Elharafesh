// src/components/CategoryTabs.jsx
import { NavLink } from "react-router-dom";
import { CATEGORIES } from "../config";

export default function CategoryTabs({ counts = {} }) {
    const item = ({ isActive }) =>
        `whitespace-nowrap rounded-full border px-4 py-1.5 text-sm transition-colors ${
            isActive ? "border-nile bg-nile text-sheet" : "border-line bg-sheet text-ink hover:border-ink"
        }`;
    return (
        <nav aria-label="التصنيفات" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
            <NavLink to="/category" end className={item}>
                الكل
            </NavLink>
            {CATEGORIES.map((c) => (
                <NavLink key={c} to={`/category/${encodeURIComponent(c)}`} className={item}>
                    {c}
                    {counts[c] != null && <span className="mr-1.5 opacity-70">{counts[c]}</span>}
                </NavLink>
            ))}
        </nav>
    );
}
