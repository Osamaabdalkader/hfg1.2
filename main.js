// استيراد Firebase SDK
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.22.1/firebase-app.js";
import { getDatabase, ref, onValue } from "https://www.gstatic.com/firebasejs/9.22.1/firebase-database.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/9.22.1/firebase-auth.js";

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
const database = getDatabase(app);
const auth = getAuth(app);

// الحصول على المنتجات من قاعدة البيانات وعرضها
const productsRef = ref(database, 'products');
const productsContainer = document.getElementById('products-container');

onValue(productsRef, (snapshot) => {
    const data = snapshot.val();
    productsContainer.innerHTML = ''; // مسح المحتوى القديم

    if (data) {
        Object.keys(data).forEach(key => {
            const product = data[key];
            const productCard = document.createElement('div');
            productCard.classList.add('product-card');

            productCard.innerHTML = `
                <img src="${product.imageURL}" alt="${product.title}">
                <div class="product-details">
                    <h3>${product.title}</h3>
                    <p><strong>السعر:</strong> ${product.price}</p>
                    <p><strong>الموقع:</strong> ${product.location}</p>
                    <p><strong>الوصف:</strong> ${product.description}</p>
                </div>
            `;
            productsContainer.appendChild(productCard);
        });
    } else {
        productsContainer.innerHTML = '<p>لا توجد منتجات حاليًا.</p>';
    }
});
