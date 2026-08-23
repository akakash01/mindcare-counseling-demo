// utils/googleAuth.js
import {
  collection,
  query,
  where,
  getDocs,
  setDoc,
  doc,
  getDoc,
} from "firebase/firestore";
import { auth, db } from "@/config/firebase"; // adjust your path
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { toast } from "react-toastify";

export const googleSignInAndStoreUser = async () => {
  try {
    // 1. Create Google Auth Provider
    const provider = new GoogleAuthProvider();

    // 2. Sign in with popup
    const result = await signInWithPopup(auth, provider);
    const user = result.user;

    const email = user.email;
    const name = user.displayName;
    const photoURL = user.photoURL;

    // 3. Check if user exists in Firestore
    const userRef = doc(db, "users", email);
    const userSnap = await getDoc(userRef);

    const generateClientId = () => {

      const letters = Math.random().toString(36).substring(2, 7).toUpperCase(); // 5 letters
      const digits = Math.floor(1000 + Math.random() * 9000); // 4 digits
      return `${letters}${digits}`;
    };

    const clientId = generateClientId();

    const token = 'USER9Zjk3rPQGHNvsmUe21Wx7btqyAKMJcfVo5gTdXLyCq4rPdmnH'
    const atoken = 'ACCESSCq4rPdmnH9Zjk3rPQGHNMJcfVo5gTdXvsmUe21Wx7btqyAKLyCq4rPQGHNMJ';

    if (!userSnap.exists()) {
      // 4. User doesn't exist → Create new
      await setDoc(userRef, {
        name,
        email,
        photoURL,
        token,
        atoken,
        clientId,
        role: "user",
        createdAt: new Date().toISOString(),
      });
      toast.success("New user created!");
    } else {
      toast.success("Welcome back!");
    }

    // 6. Return user data
    return {
      name,
      email,
      photoURL,
      role: userSnap.exists() ? userSnap.data().role : "user",
    };
  } catch (error) {
    console.error("Google Sign-In Error:", error);
    toast.error("Google sign-in failed");
    return null;
  }
};