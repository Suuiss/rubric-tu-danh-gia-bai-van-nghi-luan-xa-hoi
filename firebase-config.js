import {initializeApp} from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js';
import {getFirestore} from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js';

// DÁN cấu hình của bạn vào đây (Project settings > Your apps)
const firebaseConfig = {
  apiKey: "AIzaSyA8gHGvG-y3uHP54wFVNGKNnDCyy19o_YU",
  authDomain: "chambai-b8a74.firebaseapp.com",
  projectId: "chambai-b8a74",
  storageBucket: "chambai-b8a74.firebasestorage.app",
  messagingSenderId: "975729529543",
  appId: "1:975729529543:web:d225140ba35c1b47ba24e2",
  measurementId: "G-R0WJF5K5YG"
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
