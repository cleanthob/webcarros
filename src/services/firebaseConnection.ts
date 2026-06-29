import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyC8Z4cYXN17C80LBB6iclrG2GpHYH07Cg8",
  authDomain: "webcarros-a5bcc.firebaseapp.com",
  projectId: "webcarros-a5bcc",
  storageBucket: "webcarros-a5bcc.firebasestorage.app",
  messagingSenderId: "961959822368",
  appId: "1:961959822368:web:3dc11c315c49dd8d36a845",
};

const app = initializeApp(firebaseConfig);

const db = getFirestore(app);
const auth = getAuth(app);
// const storage=getStorage(app);

export { db, auth };
