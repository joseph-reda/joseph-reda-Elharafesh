# مكتبة الحرافيش

موقع لعرض وحجز الكتب المستعملة. React 19 و Tailwind CSS و Firebase Realtime Database، والصور على Cloudinary.

## التشغيل

```bash
npm install
npm start        # http://localhost:3000
npm run build
```

## ترتيب الملفات

- `src/config.js`: رقم واتساب والتصنيفات وبيانات المكتبة كلها في مكان واحد.
- `src/services/books.js`: القراءة والكتابة في القاعدة، والترتيب، والبحث العربي. كل الصفحات بتشارك نفس الكاش.
- `src/context/AuthContext.jsx`: دخول الأدمن بـ Firebase Authentication.
- `src/context/CartContext.jsx`: قايمة الحجز (بتحفظ أكواد الكتب بس).
- `database.rules.json`: قواعد الأمان للقاعدة.

## الترتيب

المتاح الأول دايماً، وبعدين حسب `order` من 5 لـ 1 (الأكبر الأول)، وبعدين الأحدث. الكتاب المباع بياخد `order = 0` تلقائي.

## تفعيل دخول الأدمن (مرة واحدة)

1. في Firebase: Authentication ثم Sign-in method، فعّل Email/Password.
2. من Authentication ثم Users، اعمل مستخدم بإيميل وباسورد قوي، وانسخ الـ User UID بتاعه.
3. من Realtime Database ثم Data، ضيف في الجذر: `admins` ← `<UID>` = `true`.
4. من Realtime Database ثم Rules، الصق محتوى `database.rules.json` ودوس Publish.

بعد الخطوة 4، القراءة متاحة للكتب بس، والكتابة للأدمن بس.

## متغيرات البيئة (اختياري)

لو عايز تغير مشروع Firebase أو حساب Cloudinary من غير ما تعدّل الكود، حط دول في Vercel:

`REACT_APP_FIREBASE_API_KEY`، `REACT_APP_FIREBASE_AUTH_DOMAIN`، `REACT_APP_FIREBASE_DATABASE_URL`، `REACT_APP_FIREBASE_PROJECT_ID`، `REACT_APP_FIREBASE_APP_ID`، `REACT_APP_CLOUDINARY_CLOUD`، `REACT_APP_CLOUDINARY_PRESET`.
