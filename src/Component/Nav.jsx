import BillLogo from "../assets/billLogo.png"
import { Link, NavLink } from 'react-router';
import Button from '../Ui/Button';
import { use } from "react";
import { AuthContext } from '../provider/AuthProvider';
import toast from "react-hot-toast";
import userIcon from "../assets/user.png";

const Nav = () => {
  const {user,logOut,balance} = use(AuthContext);
  const  handleLogout=() =>{
    // console.log("user tring to logOut")
    logOut()
    .then(() => {
   toast.success("you logged out Successfully!!")
    }).catch((error) => {
    //  console.log(error)
    });
  }
    return (
        <div>
<div className='w-full mx-auto'>
<div className="navbar bg-base-100 shadow-sm mt-8">
<div className="navbar-start">
<div className="dropdown">
  <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
  </div>
  <ul
    tabIndex={0}
    className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">

  <li className=' font-semibold text-lg text-[#0F0F0FB3]'>
    <NavLink className={({ isActive})=>  isActive ? 'text-blue-500 font-bold':''}  to='/'
  >Home</NavLink></li>
  <li className=' font-semibold text-lg text-[#0F0F0FB3]'><NavLink className={({ isActive})=>  isActive ? 'text-blue-500 font-bold':''} to='/bill'>Bill</NavLink>
  

  
  
  </li>
  <li className=' font-semibold text-lg text-[#0F0F0FB3]'><NavLink className={({ isActive})=>  isActive ? 'text-blue-500 font-bold':''} to='/user' >Profile</NavLink></li>

  {!user && (
  <>
    <li className=' font-semibold text-lg text-[#0F0F0FB3]'>
      <Link to="/auth/login">Login</Link>
    </li>
    <li className=' font-semibold text-lg text-[#0F0F0FB3]'>
      <Link to="/auth/register">Register</Link>
    </li>
  </>
)}


  </ul>
</div>

<a className="text-xl text-[#0F0F0FCC] font-bold flex"> <img src={BillLogo} className="w-[40px] h-[40px] object-contain"/>
<h1 className="text-lg font-medium text-gray-800">
   Pay<span className="font-bold text-indigo-600">Bondhu</span>
</h1>
</a>
</div>
<div className="navbar-center hidden lg:flex">
<ul className="menu menu-horizontal px-1">
  <li className=' font-semibold text-lg text-[#0F0F0FB3]'><NavLink className={({ isActive})=>  isActive ? 'text-blue-500 font-bold':''}  to='/'
  >Home</NavLink></li>
  <li className=' font-semibold text-lg text-[#0F0F0FB3]'><NavLink className={({ isActive})=>  isActive ? 'text-blue-500 font-bold':''} to='/bill'>Bill</NavLink></li>
  <li className=' font-semibold text-lg text-[#0F0F0FB3]'><NavLink className={({ isActive})=>  isActive ? 'text-blue-500 font-bold':''} to='/user' >Profile</NavLink></li>

</ul>
</div>


<div className="navbar-end">
  <div className="hidden lg:flex gap-4 items-center">
    {!user ? (
      <>
        <Link to="/auth/login">
          <Button label="Login" />
        </Link>
        <Link to="/auth/register">
          <Button label="Register" />
        </Link>
      </>
    ) : (
      <div className="dropdown dropdown-end">
        <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
          <div className="w-10 rounded-full bg-pink-600">


            <img className="w-12 rounded-full object-cover"
              alt="User"
              src={user && user.photoURL ? user.photoURL : userIcon}

            />
          </div>
        </div>
        <ul
          tabIndex={0}
          className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
        >
          <li>
            <span>{user.email || 'User'}</span>
          </li>
          <li>
      <span>
    Balance: {balance} Taka
    </span> 
    </li>
          <li>
            <button onClick={handleLogout}>Sign Out</button>
          </li>
        </ul>
      </div>
    )}
  </div>
</div>

</div>
</div>
    </div>
       
    );
};

export default Nav;