// استيراد Firebase SDK
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.22.1/firebase-app.js";
import { getAuth, signInWithEmailAndPassword, createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/9.22.1/firebase-auth.js";

// تهيئة Firebase - يجب استخدام إعدادات مشروعك الحقيقية
const firebaseConfig = {
    apiKey: "AIzaSyAzYZMxqNmnLMGYnCyiJYPg2MbxZMt0co0",
    authDomain: "osama-91b95.firebaseapp.com",
    databaseURL: "https://osama-91b95-default-rtdb.firebaseio.com",
    projectId: "osama-91b95",
    storageBucket: "osama-91b95.appspot.com",
    messagingSenderId: "118875905722",
    appId: "1:118875905722:web:200bff1bd99db2c1caac83",
    measurementId: "G-LEM5PVPJZC"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

const loginForm = document.getElementById('login-form');
const signupForm = document.getElementById('signup-form');

// التعامل مع تسجيل الدخول
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = loginForm['login-email'].value;
    const password = loginForm['login-password'].value;

    signInWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {
            // تسجيل الدخول بنجاح
            const user = userCredential.user;
            alert('تم تسجيل الدخول بنجاح!');
            window.location.href = 'index.html'; // إعادة التوجيه للصفحة الرئيسية
        })
        .catch((error) => {
            const errorCode = error.code;
            const errorMessage = error.message;
            alert(`خطأ في تسجيل الدخول: ${errorMessage}`);
        });
});

// التعامل مع إنشاء الحساب
signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = signupForm['signup-email'].value;
    const password = signupForm['signup-password'].value;
    const confirmPassword = signupForm['signup-confirm-password'].value;

    if (password !== confirmPassword) {
        alert('كلمتا المرور غير متطابقتين.');
        return;
    }

    createUserWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {
            // إنشاء الحساب بنجاح
            const user = userCredential.user;
            alert('تم إنشاء الحساب بنجاح!');
            window.location.href = 'index.html'; // إعادة التوجيه للصفحة الرئيسية
        })
        .catch((error) => {
            const errorCode = error.code;
            const errorMessage = error.message;
            alert(`خطأ في إنشاء الحساب: ${errorMessage}`);
        });
});
