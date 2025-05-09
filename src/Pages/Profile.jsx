import React, { use } from 'react';
import { AuthContext } from '../provider/AuthProvider';
import { useNavigate } from 'react-router';


const Profile = () => {
    const {user} = use(AuthContext);
    const navigate = useNavigate();

    const handleUpdateClick = () => {
      navigate('/update-profile'); 
    };

    return (
      <div className='flex justify-center items-center min-h-screen bg-gray-100'>
      <div className='w-full max-w-md bg-white shadow-lg rounded-lg p-6'>
        <h1 className='text-2xl font-bold mb-6 text-center text-indigo-600'>Profile</h1>
        
        <div className='mb-4'>
          
          <img 
            src={user?.photoURL} 
            alt="User" 
            className='w-24 h-24 rounded-full mx-auto mt-2 border-2 border-gray-200' 
          />
        </div>
        <div className=''>
          <p className='text-center'><strong>Name:</strong> {user?.displayName || 'N/A'}</p>
        </div>
      
        <div className='mb-4'>
          <p className='text-center'><strong>Email:</strong> {user?.email}</p>
          <h2 className='text-center'>Front-end Developer | New Learner</h2>
        </div>
        

        <div className='text-center'>
          {/* ✅ Update Button */}
          <button
            onClick={handleUpdateClick}
            className='btn btn-primary w-full mt-6 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition duration-300'
          >
            Update Information
          </button>
        </div>
      </div>
    </div>
    );
};

export default Profile;