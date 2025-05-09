import React, { createContext, useEffect, useState } from 'react';
export const AuthContext = createContext();
import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword , signOut,updateProfile, signInWithPopup } from "firebase/auth";

import {auth} from "../firebase/firebase.config";

import { GoogleAuthProvider } from "firebase/auth";



const AuthProvider = ({children}) => {
// google
    const provider = new GoogleAuthProvider();

// Balance 
const [balance, setBalance] = useState(10000); 
const [paidBills, setPaidBills] = useState([]); 

const payBill = (billId, amount) => {
  if (paidBills.includes(billId)) return false; 
  if (balance < amount) return false; // insufficient balance

  setBalance(prev => prev - amount); // deduct balance
  setPaidBills(prev => [...prev, billId]); 
  return true;
};

const [user, setUser] = useState(null);

// loading
const [loading,setLoading] =useState(true);

// console.log(loading,user);
//google
const loginWithGoogle =()=>{
    return signInWithPopup(auth,provider)
}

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
}

// Update user 
const updateUser =(updateData)=>{
return updateProfile(auth.currentUser, updateData)
}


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

const authData ={
user,
setUser,
createUser,
logOut,
signIn,
loading,
setLoading,
balance, 
paidBills, 
payBill,
updateUser,
loginWithGoogle,
}
    return <AuthContext value={authData}>
       {children}
    </AuthContext>
};

export default AuthProvider;