// src/services/cloudinary.js
// الرفع من غير توقيع (unsigned preset). حدد من إعدادات الـ preset على Cloudinary
// أقصى حجم للملف، وأنواع الصور المسموحة، وفولدر ثابت.
const CLOUD_NAME = process.env.REACT_APP_CLOUDINARY_CLOUD || "dpulqwe4z";
const UPLOAD_PRESET = process.env.REACT_APP_CLOUDINARY_PRESET || "book_store";

const MAX_SIDE = 1600;

// تصغير الصورة في المتصفح قبل الرفع: صور الموبايل بتبقى 4 ميجا أو أكتر
async function shrink(file) {
    if (!file.type.startsWith("image/") || file.size < 400 * 1024) return file;
    try {
        const bitmap = await createImageBitmap(file);
        const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(bitmap.width * scale);
        canvas.height = Math.round(bitmap.height * scale);
        canvas.getContext("2d").drawImage(bitmap, 0, 0, canvas.width, canvas.height);
        const blob = await new Promise((r) => canvas.toBlob(r, "image/jpeg", 0.82));
        return blob ? new File([blob], file.name.replace(/\.\w+$/, ".jpg"), { type: "image/jpeg" }) : file;
    } catch {
        return file;
    }
}

export async function uploadToCloudinary(files) {
    const urls = [];
    for (const original of files) {
        const file = await shrink(original);
        const formData = new FormData();
        formData.append("file", file);
        formData.append("upload_preset", UPLOAD_PRESET);

        const res = await fetch(`https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`, {
            method: "POST",
            body: formData,
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data.secure_url) {
            throw new Error(data?.error?.message || `فشل رفع الصورة ${original.name}`);
        }
        urls.push(data.secure_url);
    }
    return urls;
}

// صورة أصغر للكروت من نفس رابط Cloudinary (من غير رفع جديد)
export function thumb(url, width = 480) {
    if (!url || !url.includes("res.cloudinary.com") || !url.includes("/upload/")) return url;
    return url.replace("/upload/", `/upload/f_auto,q_auto,c_limit,w_${width}/`);
}
