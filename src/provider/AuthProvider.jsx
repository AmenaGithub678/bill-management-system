import React, { createContext, useEffect, useState } from 'react';
export const AuthContext = createContext();
import { createUserWithEmailAndPassword, getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut } from "firebase/auth";
import app from '../firebase/firebase.config';

const auth = getAuth(app);
const AuthProvider = ({children}) => {

const [user, setUser] = useState(null);

// loading
const [loading,setLoading] =useState(true);

console.log(loading,user);


// observer 
useEffect(()=>{
    const unSubscribe = onAuthStateChanged(auth,(currentUser)=>{
        setUser(currentUser);
        setLoading(false);
    });
    return ()=>{
        unSubscribe();
    }
},
 []);
// logout
 const logOut = ()=>{
return signOut(auth);
 }

// register
const createUser = (email,password)=>{
    setLoading(true);
 return createUserWithEmailAndPassword(auth,email,password);
}
// login
const signIn = ( email, password) =>{
    setLoading(true);
return signInWithEmailAndPassword(auth, email, password)
.then((result) => {
    // Signed in 
    const user = result.user;
    console.log(user)
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
  });
}

const authData ={
user,
setUser,
createUser,
logOut,
signIn,
loading,
setLoading,
}
    return <AuthContext value={authData}>
       {children}
    </AuthContext>
};

export default AuthProvider;