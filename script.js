firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();


// 1️⃣ Import Firebase functions
import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc } from "firebase/firestore";

// 2️⃣ Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyAUfvvzfbkLhk13nn2ZKIJTBqOsks0ymV8",
  authDomain: "creva-c1468.firebaseapp.com",
  projectId: "creva-c1468",
  storageBucket: "creva-c1468.firebasestorage.app",
  messagingSenderId: "860624460954",
  appId: "1:860624460954:web:d3180d3657c1054973d323"
};

// 4️⃣ Waitlist Form Submit
document.getElementById("waitlistForm").addEventListener("submit", async function (e) {
    e.preventDefault();

    const email = document.getElementById("emailInput").value;

    try {
        await addDoc(collection(db, "waitlist"), {
            email: email,
            createdAt: new Date()
        });
        console.log("Email saved to Firebase!");
        alert("🎉 You're on the waitlist!");
        document.getElementById("emailInput").value = "";
    } catch (error) {
        console.error("Error saving email:", error);
        alert("❌ Something went wrong. Try again.");
    }
});

submitEmail.addEventListener("click", () => {
    const email = emailInput.value.trim();
    console.log("Trying to save:", email); // <-- check console
    db.collection("waitlist").add({
        email: email,
        createdAt: firebase.firestore.FieldValue.serverTimestamp()
    })
    .then(() => console.log("Email saved to Firebase!"))
    .catch((error) => console.error("Error saving email:", error));
});
