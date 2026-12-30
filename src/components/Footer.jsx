// src/components/Footer.jsx
import { FaWhatsapp, FaFacebook } from "react-icons/fa";
import { Link } from "react-router-dom";
import { STORE, whatsappLink } from "../config";

export default function Footer() {
    return (
        <footer className="mt-20 bg-nile text-sheet">
            <div className="mx-auto grid max-w-shelf gap-8 px-4 py-10 md:grid-cols-3">
                <div>
                    <p className="font-display text-4xl leading-none">{STORE.name}</p>
                    <p className="mt-3 max-w-xs text-sm text-sheet/75">
                        كتب مستعملة ونادرة. بنسلّم يوم {STORE.marketDay} في {STORE.market}، وبنشحن لكل المحافظات.
                    </p>
                </div>
                <div className="text-sm">
                    <p className="mb-2 font-medium">تواصل</p>
                    <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 py-1 hover:text-ochre">
                        <FaWhatsapp aria-hidden /> <span dir="ltr">{STORE.phoneDisplay}</span>
                    </a>
                    <a href={STORE.facebook} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 py-1 hover:text-ochre">
                        <FaFacebook aria-hidden /> <span dir="ltr">{STORE.facebookHandle}</span>
                    </a>
                </div>
                <div className="text-sm">
                    <p className="mb-2 font-medium">المكتبة</p>
                    <Link to="/category" className="block py-1 hover:text-ochre">كل الكتب</Link>
                    <Link to="/contact" className="block py-1 hover:text-ochre">إزاي تحجز وتدفع</Link>
                </div>
            </div>
            <p className="border-t border-sheet/15 py-4 text-center text-xs text-sheet/60">
                © {new Date().getFullYear()} {STORE.fullName}
            </p>
        </footer>
    );
}
