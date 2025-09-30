importScripts("https://www.gstatic.com/firebasejs/8.10.0/firebase-app.js");
importScripts("https://www.gstatic.com/firebasejs/8.10.0/firebase-messaging.js");
firebase.initializeApp({
  apiKey: "AIzaSyAvarw2ctkUQMufmcBxNbRfaGF0hEfqXoc",
  authDomain: "messaging-backend-ff315.firebaseapp.com",
  projectId: "messaging-backend-ff315",
  storageBucket: "messaging-backend-ff315.firebasestorage.app",
  messagingSenderId: "902853987369",
  appId: "1:902853987369:web:3a2a043c81a3bf15aae038",
});
const messaging = firebase.messaging();