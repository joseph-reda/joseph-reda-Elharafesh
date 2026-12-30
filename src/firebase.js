// src/firebase.js
import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
import { getAuth } from "firebase/auth";

// إعدادات Firebase للويب مش سر، الحماية الحقيقية في قواعد قاعدة البيانات (database.rules.json).
// تقدر تغيّرها من متغيرات البيئة على Vercel من غير ما تلمس الكود.
const env = process.env;
const firebaseConfig = {
    apiKey: env.REACT_APP_FIREBASE_API_KEY || "AIzaSyDosJvnIDu9Ronovg5zcHs3Xq7UkFYTrDs",
    authDomain: env.REACT_APP_FIREBASE_AUTH_DOMAIN || "elharafesh-b8066.firebaseapp.com",
    databaseURL:
        env.REACT_APP_FIREBASE_DATABASE_URL ||
        "https://elharafesh-b8066-default-rtdb.firebaseio.com",
    projectId: env.REACT_APP_FIREBASE_PROJECT_ID || "elharafesh-b8066",
    appId: env.REACT_APP_FIREBASE_APP_ID || "1:250437766537:web:bd513de6004f0020902558",
};

const app = initializeApp(firebaseConfig);

export const db = getDatabase(app);
export const auth = getAuth(app);
