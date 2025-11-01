// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDJ4qJan-jCZ1dLiL_dGaerHGZvfRxy7zA",
  authDomain: "review1-6870d.firebaseapp.com",
  projectId: "review1-6870d",
  storageBucket: "review1-6870d.firebasestorage.app",
  messagingSenderId: "1049728430064",
  appId: "1:1049728430064:web:d95a21be8200c9d2cb7735",
  measurementId: "G-J9H981DQ1C"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

let submitBtn = document.getElementById("submitBtn");
let reviewsList = document.getElementById("reviewsList");

// Trimite review
function addReview() {
  let user = document.getElementById("userName").value.trim();
  let text = document.getElementById("reviewText").value.trim();

  if(user === "" || text === "") {
    alert("Completează toate câmpurile!");
    return;
  }

  db.collection("reviews").add({
    user: user,
    text: text,
    date: new Date()
  });

  document.getElementById("userName").value = "";
  document.getElementById("reviewText").value = "";
}

// Ascultare live: afisează toate review-urile
db.collection("reviews").orderBy("date").onSnapshot(snapshot => {
  reviewsList.innerHTML = "";
  snapshot.forEach(doc => {
    let data = doc.data();
    let div = document.createElement("div");
    div.className = "review";
    div.innerHTML = `<strong>${data.user}</strong>:<br>${data.text}`;
    reviewsList.appendChild(div);
  });
});

// Event listener pentru buton
submitBtn.addEventListener("click", addReview);
