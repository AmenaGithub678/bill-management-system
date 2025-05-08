import React, { use } from 'react';
import { AuthContext } from '../provider/AuthProvider';


const Profile = () => {
    const {user} = use(AuthContext);
    return (
        <div>
    
  <div className=''>{user && user.email}
<h1>Profie</h1>
  </div>
        </div>
    );
};

export default Profile;