// src/context/AuthContext.jsx
// تسجيل دخول حقيقي بـ Firebase Authentication.
// الأدمن هو أي حساب الـ uid بتاعه متسجل في /admins/{uid} = true في القاعدة،
// ونفس الشرط ده موجود في database.rules.json، فمحدش يقدر يكتب غير الأدمن.
import { createContext, useContext, useEffect, useState } from "react";
import { onAuthStateChanged, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { ref, get } from "firebase/database";
import { auth, db } from "../firebase";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [state, setState] = useState({ user: null, isAdmin: false, loading: true });

    useEffect(() => {
        return onAuthStateChanged(auth, async (user) => {
            if (!user) {
                setState({ user: null, isAdmin: false, loading: false });
                return;
            }
            let isAdmin = false;
            try {
                const snap = await get(ref(db, `admins/${user.uid}`));
                isAdmin = snap.val() === true;
            } catch {
                isAdmin = false;
            }
            setState({ user, isAdmin, loading: false });
        });
    }, []);

    const value = {
        ...state,
        login: (email, password) => signInWithEmailAndPassword(auth, email.trim(), password),
        logout: () => signOut(auth),
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
    return useContext(AuthContext);
}
