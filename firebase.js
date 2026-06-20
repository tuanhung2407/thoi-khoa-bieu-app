// 1. Dùng link CDN (Đừng đổi các dòng này)
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-app.js";
import { getAuth, GoogleAuthProvider } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore.js";

// 2. Cấu hình (Copy phần này từ image_6725c7.png vào đây)
const firebaseConfig = {
  apiKey: "AIzaSyAgd_qsOACoALbBM2vkfcDZzhc0-4dscCM",
  authDomain: "app-thoi-khoa-bieu.firebaseapp.com",
  projectId: "app-thoi-khoa-bieu",
  storageBucket: "app-thoi-khoa-bieu.firebasestorage.app",
  messagingSenderId: "990355516161",
  appId: "1:990355516161:web:38f0fbae006b388618c900"
};

// 3. Khởi tạo (Không cần dòng getAnalytics như trong ảnh nếu bạn không dùng)
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const provider = new GoogleAuthProvider();