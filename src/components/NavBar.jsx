import { Link, useNavigate } from "react-router-dom";
import ConnectionsLogo from "../svg/Connection";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import axios from "axios";
import { BASE_URL } from "../constants";
import {removeUser} from "../store/slices/userSlice"
// import { Link } from "react-router-dom";


const Navbar = function(){
  const navigate = useNavigate();  
  const userData = useSelector(store=>store.user);
  const dispatch = useDispatch();
  const handleLogout = async ()=>{
    try{
      await axios.post(`${BASE_URL}/logout`,{}, {
        withCredentials: true,
      });
      dispatch(removeUser());
      navigate("/login")
    }
    catch(err){
      console.log("Error:" + err.message);
    }
  }

    return (
      <div className="fixed navbar bg-base-100 shadow-sm">
        <div className="flex-1">
          <a className="btn btn-ghost text-xl relative -ml-4">
            <div>
              <ConnectionsLogo />
            </div>
            <h1 className="absolute top-1.5 right-12">Connection</h1>
          </a>
        </div>
        { userData &&
        <div className="flex gap-2 mr-4">
          <div className="dropdown dropdown-end">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost btn-circle avatar"
            >
              <div className="w-10 rounded-full">
                <img
                  alt="Tailwind CSS Navbar component"
                  src={userData.data?.url}
                />
              </div>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              <li>
                <Link to="/profile" className="justify-between">
                  Profile
                  <span className="badge">New</span>
                </Link>
              </li>
              <li>
                <a>Settings</a>
              </li>
              <li>
                <a onClick={handleLogout} >Logout</a>
              </li>
            </ul>
          </div>
        </div>
        }
      </div>
    );
}
 
export default Navbar