import React, { use } from 'react';
import bgImage from "../assets/bgImg.png"
import { Link } from 'react-router';
import { AuthContext } from '../provider/AuthProvider';
import toast from 'react-hot-toast';
import { FcGoogle } from "react-icons/fc";

const Register = () => {
  const {createUser,setUser,updateUser,loginWithGoogle} = use(AuthContext)
const  handleRegister=(e)=>{
  e.preventDefault();
    // console.log(e.target);
    const form = e.target;
    const name = form.name.value;
    const photo = form.photo.value;
    const email = form.email.value;
    const password = form.password.value;

if(password.length<6){
      toast.error("Password must be equal or greater than 6 characters");
      return;
  }
  if( !/[a-z]/.test(password)){
    toast.error("password must  contain at least one lower case letter")
    return;
}
if( !/[A-Z]/.test(password)){
  toast.error("password must  contain at least one Upper case letter")
    return;
}

    // console.log({ name, photo, email, password });

    // REGISTER
createUser(email,password)
.then((result) => {
      // Signed up 
      const user = result.user;
      // called updateUser function
      updateUser({ displayName:name, photoURL:photo}).then(()=>{
        setUser({...user,displayName:name, photoURL:photo});
      }).catch((error) => {
        setUser(user)
      });

       toast.success("You register successfully!");
    })
    .catch((error) => {
      const errorCode = error.code;
      const errorMessage = error.message;
      toast.error(errorMessage)
      return;
    });
}

// Google
const handleMygoogle =()=>{
  loginWithGoogle()
  .then(()=>{
toast.success("succefully login!!!")
  })
  .catch((error)=>{

  })

}

    return (
      <div className="flex justify-center min-h-screen items-center"
      style={{
        backgroundImage: `url(${bgImage})`,
      }}>
      <div className="hero-content flex-col lg:flex-row-reverse">       
      <div className="card w-full max-w-lg shadow-2xl bg-white py-8 px-6 rounded-lg">
      <h2 className="font-semibold text-lg text-center">
         Create Your Account
        </h2>
<form onSubmit={handleRegister} className="card-body">
          <fieldset className="fieldset">
            {/* Name  */}
            <label className="label">Name</label>
            <input
              name="name"
              type="text"
              className="input"
              placeholder="Name"
              required
            />

   {/* {nameError && <p className="text-xs text-error">{nameError}</p>} */}

            {/* Photo URl  */}
            <label className="label">Photo URl </label>
            <input
              name="photo"
              type="text"
              className="input"
              placeholder="Photo URl"
              required
            />

            {/* email  */}
            <label className="label">Email</label>
            <input
              name="email"
              type="email"
              className="input"
              placeholder="Email"
              required
            />

            {/* password  */}
            <label className="label">Password</label>
            <input
              name="password"
              type="text"
              className="input"
              placeholder="Password"
              required
            />

            <button type="submit" className="btn btn-neutral mt-4">
              Register
            </button>
            <p className="font-semibold text-center pt-5">
      Have An Account ? just{" "} 
              <Link className="text-secondary" to="/auth/login">
                Login
              </Link>
            </p>
           <p className='text-center font-semibold'>Or</p>
            <div className="mt-1">
  <button onClick={handleMygoogle} className="btn btn-outline w-full flex items-center justify-center gap-2">
    <FcGoogle className="text-xl" />
    Register with Google
  </button>
</div>           
          </fieldset>
        </form>
                </div>
              </div>
            </div>
    );
};

export default Register;