import React from 'react'
import EditUser from './EditUser'
import { useSelector } from 'react-redux'
import axios from 'axios';
import { BASE_URL } from '../constants';

const Profile = () => {
  const user = useSelector(store=>store.user);
  console.log(user,"user")
  return (
    <div className='pt-40'>
        {user && <EditUser user={user.data}/>}
    </div>
  )
}

export default Profile