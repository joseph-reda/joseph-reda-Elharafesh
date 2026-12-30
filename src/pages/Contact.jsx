// src/pages/Contact.jsx
import { FaWhatsapp, FaFacebook, FaEnvelope } from "react-icons/fa";
import { STORE, whatsappLink } from "../config";

export default function Contact() {
    const rows = [
        ["الحجز", "ابعت اسم الكتاب أو صورته على واتساب أو فيسبوك، أو ابعت قايمة الحجز من الموقع."],
        ["الدفع", `فودافون كاش على ${STORE.vodafoneCash}، أو إنستاباي على ${STORE.instapay}.`],
        ["الاستلام", `كل يوم ${STORE.marketDay} في ${STORE.market}، أو بالبريد المصري لكل المحافظات.`],
        ["الشحن", `من ${STORE.shippingFrom} جنيه، وبيزيد حسب وزن الكتب وعددها.`],
        ["كتب جديدة", `بننزل كتب جديدة ${STORE.newBooksSchedule}.`],
    ];

    return (
        <div className="mx-auto max-w-3xl px-4 pt-10">
            <h1 className="font-display text-5xl text-nile">إزاي تحجز</h1>

            <dl className="mt-8 divide-y divide-line border-y border-line">
                {rows.map(([k, v]) => (
                    <div key={k} className="grid gap-1 py-4 sm:grid-cols-[8rem_1fr]">
                        <dt className="font-bold">{k}</dt>
                        <dd className="text-ink/85">{v}</dd>
                    </div>
                ))}
            </dl>

            <h2 className="mt-12 text-xl font-bold">كلّمنا</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-whatsapp py-3">
                    <FaWhatsapp aria-hidden /> <span dir="ltr">{STORE.phoneDisplay}</span>
                </a>
                <a href={STORE.facebook} target="_blank" rel="noopener noreferrer" className="btn-quiet py-3">
                    <FaFacebook aria-hidden /> فيسبوك
                </a>
                <a href={`mailto:${STORE.email}`} className="btn-quiet py-3">
                    <FaEnvelope aria-hidden /> إيميل
                </a>
            </div>
            <p className="mt-6 text-sm text-muted">{STORE.address}</p>
        </div>
    );
}
