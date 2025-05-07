import React from 'react';
import bgImage from "../assets/bgImg.png"
import { Link} from 'react-router';
const Login = () => {

    return (

      
<div className="flex justify-center min-h-screen items-center"
style={{
  backgroundImage: `url(${bgImage})`,
}}>
<div className="hero-content flex-col lg:flex-row-reverse">       
<div className="card bg-gray w-full max-w-lg shrink-0 shadow-2xl">
<h2 className="font-semibold text-lg text-center">
          Login 
        </h2>
            <form className="card-body">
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
          type="password"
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
          </fieldset>
        </form>
          </div>
        </div>
      </div>
    );
};

export default Login;