// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyCczCgplxcgbyI-C0BBaDhDGwoya92Y7TY",
  authDomain: "buxxvipmodz.firebaseapp.com",
  databaseURL: "https://buxxvipmodz-default-rtdb.firebaseio.com",
  projectId: "buxxvipmodz",
  storageBucket: "buxxvipmodz.firebasestorage.app",
  messagingSenderId: "338841686968",
  appId: "1:338841686968:web:91a74ff167bc1799e9b54d",
  measurementId: "G-XGK3Z04XXQ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };