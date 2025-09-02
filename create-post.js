// استيراد Firebase SDK
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.22.1/firebase-app.js";
import { getDatabase, ref, push } from "https://www.gstatic.com/firebasejs/9.22.1/firebase-database.js";
import { getStorage, ref as storageRef, uploadBytes, getDownloadURL } from "https://www.gstatic.com/firebasejs/9.22.1/firebase-storage.js";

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
const storage = getStorage(app);

const postForm = document.getElementById('post-form');

postForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const title = postForm['post-title'].value;
    const description = postForm['post-description'].value;
    const location = postForm['post-location'].value;
    const price = postForm['post-price'].value;
    const imageFile = postForm['post-image'].files[0];

    // رفع الصورة إلى Firebase Storage
    const storageReference = storageRef(storage, `images/${imageFile.name}`);
    await uploadBytes(storageReference, imageFile);
    const imageURL = await getDownloadURL(storageReference);

    // حفظ بيانات المنتج في Firebase Realtime Database
    const productsRef = ref(database, 'products');
    await push(productsRef, {
        title: title,
        description: description,
        location: location,
        price: price,
        imageURL: imageURL
    });

    alert('تم نشر الإعلان بنجاح!');
    postForm.reset();
});
