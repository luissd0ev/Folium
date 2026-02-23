import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyCFJX8QeUYaL0rNIkUN-EwTuBbLwobHQaU",
  authDomain: "fb-crud-react-e2a5f.firebaseapp.com",
  projectId: "fb-crud-react-e2a5f",
  storageBucket: "fb-crud-react-e2a5f.appspot.com",
  messagingSenderId: "413530668970",
  appId: "1:413530668970:web:486eb79285d1b004acf5d3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication
export const auth = getAuth(app);

export default app;
