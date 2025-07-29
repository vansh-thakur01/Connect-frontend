import { useState } from "react";
import UserCard from "./UserCard";
import { useDispatch } from "react-redux";
import axios from "axios"
import { BASE_URL } from "../constants";
import { addUser } from "../store/slices/userSlice";

const EditUser = ({ user }) => {
  const {
    firstName: firstNameD,
    lastName: lastNameD,
    age: ageD,
    url: urlD,
    about: aboutD,
  } = user;
  const [firstName, setFirstName] = useState(firstNameD || "");
  const [lastName, setLastName] = useState(lastNameD || "");
  const [age, setAge] = useState(ageD || "");
  const [url, setUrl] = useState(urlD || "");
  const [about, setAbout] = useState(aboutD || "");
  const dispatch = useDispatch();
  const [updateHappend, setUpdateHappen] = useState(false);

  const handleProfileUpdate = async (e) => {
    try{
        e.preventDefault();
        const res = await axios.patch(`${BASE_URL}/profile/edit`, {firstName,lastName,age,url,about},{withCredentials:true});

        dispatch(addUser(res.data.data));
        setUpdateHappen(true);
        setTimeout(()=>{
            setUpdateHappen(false);
        },1500)

    }catch(err){
        console.log("Error: " + err.message);
    }
  };

  return (
    <div className="flex items-center justify-center gap-20">
      <div className="w-full max-w-md bg-white  p-6 rounded-2xl shadow-lg">
        {updateHappend && <div className="toast toast-top toast-center">
          <div className="alert alert-info font-semibold">
            <span>{firstName}, your profile updated successfully</span>
          </div>
        </div>}
        <h2 className="text-xl font-bold mb-4 text-center text-gray-900">
          Edit User
        </h2>
        <form onSubmit={handleProfileUpdate} className="space-y-4">
          <div>
            <label className="block text-gray-700 mb-1">First Name</label>
            <input
              type="text"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              className="w-full border text-gray-700 border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div>
            <label className="block text-gray-700 mb-1">Last Name</label>
            <input
              type="text"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              className="w-full border text-gray-800 border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div>
            <label className="block text-gray-700 mb-1">Age</label>
            <input
              type="text"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              className="w-full border text-gray-800 border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div>
            <label className="block text-gray-700 mb-1">Url</label>
            <input
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="w-full border text-gray-800 border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div>
            <label className="block text-gray-700 mb-1">About</label>
            <input
              type="text"
              value={about}
              onChange={(e) => setAbout(e.target.value)}
              className="w-full border text-gray-800 border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div className="flex justify-end space-x-2 mt-6">
            <button
              type="submit"
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg"
            >
              Save
            </button>
          </div>
        </form>
      </div>
      <div>
        <UserCard
          user={{ firstName, lastName, age, url, about, notShow: true }}
        />
      </div>
    </div>
  );
};

export default EditUser;
