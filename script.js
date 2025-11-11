 
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-analytics.js";
  import { getDatabase , ref , set , onValue } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-database.js";
  
  const firebaseConfig = {
    apiKey: "AIzaSyChcPXUPwvlzuac1ZILn3qCem6SfD6eMO4",
    authDomain: "real-time-data-base-1a8fb.firebaseapp.com",
    databaseURL: "https://real-time-data-base-1a8fb-default-rtdb.firebaseio.com",
    projectId: "real-time-data-base-1a8fb",
    storageBucket: "real-time-data-base-1a8fb.firebasestorage.app",
    messagingSenderId: "632165690035",
    appId: "1:632165690035:web:0a03dce7002c341360dec6",
    measurementId: "G-ECSM6LRFP9"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);
const db = getDatabase(app);
const counterRef = ref(db , "counter");

function updateCounter(value){
    set(counterRef , value)
}

document.getElementById("increment").addEventListener("click", ()=>{
    let count = Number(document.getElementById("counter").innerText);
    updateCounter(count + 1);
})
document.getElementById("decrement").addEventListener("click", ()=>{
    let count = Number(document.getElementById("counter").innerText);
    updateCounter(count - 1);
})
onValue(counterRef , function(snapshot){
    document.getElementById("counter").innerText = snapshot.val();

})


