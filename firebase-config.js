<script type="module">
  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-analytics.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyD8TsnXffxDlKhs5-Latiy2Eat8-C9Qp5Y",
    authDomain: "arabic-chess.firebaseapp.com",
    projectId: "arabic-chess",
    storageBucket: "arabic-chess.firebasestorage.app",
    messagingSenderId: "45232773076",
    appId: "1:45232773076:web:4b5a01500c4c19185ee841",
    measurementId: "G-HJDLBQCK0D"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);
</script>