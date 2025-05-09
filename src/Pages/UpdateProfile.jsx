import React, { use } from "react";
import { AuthContext } from "../provider/AuthProvider";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";


const UpdateProfile = () => {

const navigate = useNavigate();


const { user, updateUser, setUser } = use(AuthContext);

  const handleUpdate = (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value;
    const photo = form.photo.value;

    updateUser({ displayName: name, photoURL: photo })
      .then(() => {
      
        setUser({ ...user, displayName: name, photoURL: photo });
        toast.success("Profile updated successfully!");
         navigate("/user")
      })
      .catch((error) => {
        // console.log(error);
        toast.error("Failed to update profile");
      });
  };

  return (

    <div className="flex justify-center items-center min-h-screen">
       
      <form onSubmit={handleUpdate} className="bg-white p-6 rounded shadow-md w-96">
        <h2 className="text-xl font-bold mb-4">Update Profile</h2>

        <label className="label">Name</label>
        <input
          name="name"
          type="text"
          defaultValue={user?.displayName}
          className="input input-bordered w-full mb-3"
        />

        <label className="label">Photo URL</label>
        <input
          name="photo"
          type="text"
          defaultValue={user?.photoURL}
          className="input input-bordered w-full mb-3"
        />

        <button type="submit"
       className="btn btn-neutral w-full">
          Update
        </button>
      </form>
    </div>
  );
};

export default UpdateProfile;
