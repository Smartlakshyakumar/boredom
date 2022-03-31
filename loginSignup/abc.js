    console.log("Loading firebase");
    // Import the functions you need from the SDKs you need
    import { initializeApp } from 'firebase/app';
    import { getDatabase } from "firebase/database";
    // TODO: Add SDKs for Firebase products that you want to use
    // https://firebase.google.com/docs/web/setup#available-libraries

    // Your web app's Firebase configuration
    // For Firebase JS SDK v7.20.0 and later, measurementId is optional
    const firebaseConfig = {
        apiKey: "AIzaSyBlbve_QVZkt4ns1GhfKXJEB5YfziyIkBM",
        authDomain: "report-project-2db60.firebaseapp.com",
        databaseURL: "https://report-project-2db60-default-rtdb.firebaseio.com",
        projectId: "report-project-2db60",
        storageBucket: "report-project-2db60.appspot.com",
        messagingSenderId: "1010937913051",
        appId: "1:1010937913051:web:902917a4a3dd820eca36fe",
        measurementId: "G-04M747GP99"
    };

    // Initialize Firebase
    const app = initializeApp(firebaseConfig);
    const database = getDatabase(app);
    console.log("Loaded firebase");




