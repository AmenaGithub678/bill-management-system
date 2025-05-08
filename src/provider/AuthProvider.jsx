import React, { createContext, useEffect, useState } from 'react';
export const AuthContext = createContext();
import { createUserWithEmailAndPassword, getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut } from "firebase/auth";
import app from '../firebase/firebase.config';

const auth = getAuth(app);
const AuthProvider = ({children}) => {

// Balance 
const [balance, setBalance] = useState(10000); // নতুন: initial balance
const [paidBills, setPaidBills] = useState([]); // নতুন: paid bill IDs track করতে

const payBill = (billId, amount) => {
  if (paidBills.includes(billId)) return false; // double payment block
  if (balance < amount) return false; // insufficient balance

  setBalance(prev => prev - amount); // deduct balance
  setPaidBills(prev => [...prev, billId]); // track paid bill
  return true;
};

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
balance, 
paidBills, 
payBill,
}
    return <AuthContext value={authData}>
       {children}
    </AuthContext>
};

export default AuthProvider;