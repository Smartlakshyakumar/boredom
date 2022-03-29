import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyBx2CNhNBMJw2i336Wv7_larX9NVU0jWwk",
    authDomain: "police-report-project-65dc3.firebaseapp.com",
    projectId: "police-report-project-65dc3",
    storageBucket: "police-report-project-65dc3.appspot.com",
    messagingSenderId: "977783073509",
    appId: "1:977783073509:web:653a6503ad83654b8fc20c",
    measurementId: "G-VLSV9MN1NS"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
//const analytics = getAnalytics(app);