import React, { use } from 'react';
import bgImage from "../assets/bgImg.png"
import { Link } from 'react-router';
import { AuthContext } from '../provider/AuthProvider';
const Register = () => {
  const {createUser,setUser} = use(AuthContext)
const  handleRegister=(e)=>{
  e.preventDefault();
    console.log(e.target);
    const form = e.target;
    const name = form.name.value;
    const photo = form.photo.value;
    const email = form.email.value;
    const password = form.password.value;

    if(password.length<6){
      alert("password must be quaal or grater than 6");
      return;
  }
  if( !/[a-z]/.test(password)){
    alert("password must  contain at least one lower case letter")
    return;
}
if( !/[A-Z]/.test(password)){
    alert("password must  contain at least one Upper case letter")
    return;
}

    console.log({ name, photo, email, password });

createUser(email,password)
.then((result) => {
      // Signed up 
      const user = result.user;
       setUser(user);
    })
    .catch((error) => {
      const errorCode = error.code;
      const errorMessage = error.message;
      alert(errorMessage);
    
    });
}

    return (
      <div className="flex justify-center min-h-screen items-center"
      style={{
        backgroundImage: `url(${bgImage})`,
      }}>
      <div className="hero-content flex-col lg:flex-row-reverse">       
      <div className=" bg-gray card w-full max-w-lg shrink-0 shadow-2xl py-5">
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
              type="password"
              className="input"
              placeholder="Password"
              required
            />

            <button type="submit" className="btn btn-neutral mt-4">
              Register
            </button>
            <p className="font-semibold text-center pt-5">
              Allready Have An Account ?{" "}
              <Link className="text-secondary" to="/auth/login">
                Login
              </Link>
            </p>
          </fieldset>
        </form>
                </div>
              </div>
            </div>
    );
};

export default Register;