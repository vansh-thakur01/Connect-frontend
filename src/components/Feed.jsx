import { useDispatch, useSelector } from "react-redux"
import UserCard from "./UserCard"
import axios from "axios";
import { BASE_URL } from "../constants";
import { useEffect } from "react";
import { addFeed } from "../store/slices/feedSlice";

const Feed = () => {
  const dispatch = useDispatch();
  const feed = useSelector(store => store.feed);
  
  const getFeed = async ()=>{
    try{
      if(feed) return;

      const res = await axios.get(`${BASE_URL}/feed`,{withCredentials:true});
      
      dispatch(addFeed(res.data.data));

    }catch(err){
      console.log("Error" + err.message);
    }
  }

  useEffect(()=>{
    getFeed();
  },[])

  return (
    <div className="pt-40">
      {feed && <UserCard user={feed[0]}/>}
    </div>
  )
}

export default Feed