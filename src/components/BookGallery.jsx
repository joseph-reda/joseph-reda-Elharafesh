// src/components/BookGallery.jsx
import { useState } from "react";
import { thumb } from "../services/cloudinary";

export default function BookGallery({ images, title, sold }) {
    const [active, setActive] = useState(0);
    const list = images.length ? images : ["/placeholder.svg"];
    const current = list[Math.min(active, list.length - 1)];

    return (
        <div>
            <div className="relative aspect-[3/4] overflow-hidden rounded-sm bg-nile-soft shadow-[0_18px_30px_-22px_rgba(23,35,30,.7)]">
                <img
                    src={thumb(current, 1000)}
                    alt={`غلاف ${title}`}
                    className={`h-full w-full object-contain ${sold ? "grayscale-[.85] opacity-75" : ""}`}
                />
                {sold && (
                    <span className="absolute inset-0 grid place-items-center">
                        <span className="stamp text-4xl">اتباع</span>
                    </span>
                )}
            </div>
            {list.length > 1 && (
                <div className="mt-3 flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="صور الكتاب">
                    {list.map((src, i) => (
                        <button
                            key={src + i}
                            type="button"
                            role="tab"
                            aria-selected={i === active}
                            aria-label={`صورة ${i + 1}`}
                            onClick={() => setActive(i)}
                            className={`h-20 w-16 shrink-0 overflow-hidden rounded-sm border-2 ${
                                i === active ? "border-ochre" : "border-transparent opacity-70 hover:opacity-100"
                            }`}
                        >
                            <img src={thumb(src, 160)} alt="" className="h-full w-full object-cover" loading="lazy" />
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
