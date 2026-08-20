// firebase-init.js
const firebaseConfig = {
  apiKey: "AIzaSyCQ5f7iuoAxR-AEJUae-afd_nckN5CyMvQ",
  authDomain: "seatallotment-f6e46.firebaseapp.com",
  projectId: "seatallotment-f6e46",
  storageBucket: "seatallotment-f6e46.firebasestorage.app",
  messagingSenderId: "124758482778",
  appId: "1:124758482778:web:a495aeeca9d08a782e1d63",
  measurementId: "G-Z4S75KNMXP"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// YE SABSE BADI GALTI THI — PURANA VERSION MEIN AUTH ALAG SE LOAD KARNA PADTA HAI
// AB YE DAAL DIYA — AB KABHI BHI "auth is not a function" NHI AAYEGA!

// Firebase Auth aur Firestore ko global bana diya
window.auth = firebase.auth();
window.db = firebase.firestore();

console.log("Firebase + Auth + Firestore fully loaded!");