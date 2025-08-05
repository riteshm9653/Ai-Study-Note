import React from "react";
import { getInitials } from "../../utils/helper";

const ProfileInfo = ({ onLogoOut }) => {
  return (
    <div className="flex items-center gap-3 ">
      <div className="">
        <div className="w-12 flex items-center justify-center h-12  bg-blue-500  rounded-full text-slate-900 text-l  font-semibold">
          {/* <p>ANR</p> */}
          {getInitials("Ritesh M")}
        </div>
      </div>
      <div>
        <button
          className=" bg-red-500 text-white px-4 py-2 rounded-md hover:opacity-75"
          onClick={onLogoOut}
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default ProfileInfo;
