// import { signInWithPopup, GoogleAuthProvider } from "firebase/auth";
// import { auth, db } from "@/config/firebase";
// import {
//     collection,
//     query,
//     where,
//     getDocs,
//     setDoc,
//     doc
// } from "firebase/firestore";
// import { toast } from "react-toastify";
// import { useRouter } from "next/navigation";

// const provider = new GoogleAuthProvider();

// export const signInWithGoogle = async () => {
//     try {
//         const result = await signInWithPopup(auth, provider);
//         const user = result.user;

//         const email = user.email;
//         const name = user.displayName;
//         const photo = user.photoURL;

//         let userData = null;
//         let userRole = "user";

//         const token = 'USER9Zjk3rPQGHNvsmUe21Wx7btqyAKMJcfVo5gTdXLyCq4rPdmnH'
//         const atoken = 'ACCESSCq4rPdmnH9Zjk3rPQGHNMJcfVo5gTdXvsmUe21Wx7btqyAKLyCq4rPQGHNMJ';

//         // Check in users collection
//         const usersQuery = query(collection(db, "users"), where("email", "==", email));
//         const usersSnapshot = await getDocs(usersQuery);

//         if (!usersSnapshot.empty) {
//             const docSnap = usersSnapshot.docs[0];
//             userData = docSnap.data();
//             userRole = userData.role || "user";
//         } else {
//             // Check in doctors collection
//             const doctorsQuery = query(collection(db, "doctors"), where("email", "==", email));
//             const doctorsSnapshot = await getDocs(doctorsQuery);

//             if (!doctorsSnapshot.empty) {
//                 const docSnap = doctorsSnapshot.docs[0];
//                 userData = docSnap.data();
//                 userRole = userData.role || "doctor";
//             } else {
//                 // 🔥 User doesn't exist in either – auto create in users
//                 const newDocRef = doc(collection(db, "users", user.email));
//                 const newProfile = {
//                     name: name,
//                     email: email,
//                     photoURL: photo,
//                     role: "user",
//                     token,
//                     atoken,
//                     createdAt: new Date().toISOString(),
//                 };

//                 await setDoc(newDocRef, newProfile);
//                 userData = newProfile;
//                 userRole = "user";

//                 toast.success("New user created ");
//             }
//         }

//         toast.success("Login successful");
//         return userRole;

//     } catch (error) {
//         console.error("Google login failed:", error);
//         toast.error("Login failed: ");
//     }
// };
