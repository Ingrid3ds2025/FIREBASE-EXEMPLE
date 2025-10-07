import { initializeApp } from "firebase/app";
import {getFirestore} from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyDg5QnT8NViUUgEsiO56QsrKSCwgP8JqiM",
  authDomain: "devcurso-20792.firebaseapp.com",
  projectId: "devcurso-20792",
  storageBucket: "devcurso-20792.firebasestorage.app",
  messagingSenderId: "677564177821",
  appId: "1:677564177821:web:142f4d7ccdb4e038602374",
  measurementId: "G-H1CHRB4WGT"
};


const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export {db};
