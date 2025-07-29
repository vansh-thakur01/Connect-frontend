import { useEffect } from "react";
import Navbar from "../components/NavBar";
import {Outlet} from "react-router-dom"
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { BASE_URL } from "../constants";
import { useNavigate } from "react-router-dom";
import { addUser } from "../store/slices/userSlice";

const Body = ()=>{
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const userData = useSelector(store=>store.user);
 
    const fetchUserData = async () => {
      try {
        if(userData){
            return
        } 
        const res = await axios.get(`${BASE_URL}/profile`, {
          withCredentials: true,
        });
        if (!res.data.data) return navigate("/login");
        else dispatch(addUser(res.data));
      } catch (err) {
        console.log("Error: " + err.message);
      }
    };

    useEffect(()=>{
        try{
           fetchUserData();
        }catch(err){
            console.log("Error: " + err.message);
        }
    },[]);

    return (
        <div>
            <Navbar/>
            <Outlet/>
        </div>
    )
}

export default Body;