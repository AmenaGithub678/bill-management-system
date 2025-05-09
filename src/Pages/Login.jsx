import React, { use } from 'react';
import bgImage from "../assets/bgImg.png"
import { Link, useNavigate} from 'react-router';
import { AuthContext } from '../provider/AuthProvider';
import { useLocation } from 'react-router';
import toast from 'react-hot-toast';
import { FcGoogle } from "react-icons/fc";
const Login = () => {
   const {signIn} = use(AuthContext);

  // location
  const location = useLocation()
  console.log(location)

  const navigate = useNavigate();

const handleLogin =(e) =>{
  e.preventDefault();
  const form = e.target; 
    const email = form.email.value;
    const password = form.password.value;
    console.log({ email, password});

    signIn(email,password)
    .then((result) => {
      // Signed in 
      const user = result.user;
     console.log(user);
    //  navigate(`${location.state ? location.state : "/"}`)
    navigate(location?.state ? location.state : "/")
    })
    .catch((error) => {
      console.log(error)
      const errorCode = error.code;
      const errorMessage = error.message;
      toast.error(errorMessage)
    });
  
};
    return (

      
<div className="flex justify-center min-h-screen items-center"
style={{
  backgroundImage: `url(${bgImage})`,
}}>
<div className="hero-content flex-col lg:flex-row-reverse">       
<div className="card w-full max-w-lg shadow-2xl bg-white py-8 px-6 rounded-lg">
<h2 className="font-semibold text-lg text-center">
          Login 
</h2>
 <form onSubmit={handleLogin} className="card-body">
      <fieldset className="fieldset">
   {/* email  */}
     <label className="label">Email</label>
      <input
        name="email"
        type="email"
        className="input"
        placeholder="Email"
        required
            />
     {/* passowrd  */}
     <label className="label">Password</label>
        <input
          name="password"
          type="text"
          className="input"
          placeholder="Password"
          required
            />
        <div>
       <a className="link link-hover">Forgot password?</a>
      </div>

      {/* {error && <p className="text-red-400 text-xs">{error}</p>} */}

     <button type="submit" className="btn btn-neutral mt-4">
        Login
    </button>
     <p className="font-semibold text-center pt-5">
       Dont’t Have An Account ?{" "}
     <Link className="text-secondary" to="/auth/register">
        Register
     </Link>
     </p>
           {/* google */}
           <p className='text-center font-semibold'>Or</p>
                       <div className="mt-1">
             <button className="btn btn-outline w-full flex items-center justify-center gap-2">
               <FcGoogle className="text-xl" />
               Register with Google
             </button>
</div>


    <Link to="/"className='mx-auto mt-2'>
     <button className="btn btn-error">Go Back to home</button>
      </Link>
      </fieldset>
        </form>
          </div>
        </div>
      </div>
    );
};

export default Login;