import React from "react";

const UserCard = ({ user }) => {
  console.log(user, "asdfdf");
  const { firstName, lastName, age, url, about, notShow } = user;

  return (
    <div className="w-[90%] max-w-md mx-auto bg-white/90 rounded-3xl shadow-xl overflow-hidden relative">
      {/* Full Photo */}
      <img
        src={
          url ||
          "https://www.shutterstock.com/image-vector/default-avatar-profile-icon-social-600nw-1906669723.jpg"
        }
        alt="User"
        className="w-full h-[480px] object-cover"
      />

      {/* Overlay Info */}
      <div className="bottom-24 px-6 mb-5 drop-shadow-lg  text-gray-800 mt-4">
        <div className="pb-5">
          <h2 className="text-2xl font-bold">
            {firstName} {lastName}
          </h2>
          <p className="text-lg">Age: {age}</p>
        </div>
        <p className="text-lg">About: {about}</p>
      </div>

      {/* Buttons */}
      {!notShow && (
        <div className="flex justify-between p-4 px-6 -mt-4">
          <button className="bg-red-400 hover:bg-red-500 text-white w-40 rounded-2xl h-10 font-semibold text-2xl">
            Ignore
          </button>
          <button className="bg-gray-600 hover:bg-gray-800 text-white w-40 h-10 rounded-2xl font-semibold text-2xl">
            Interested
          </button>
        </div>
      )}
    </div>
  );
};

export default UserCard;
