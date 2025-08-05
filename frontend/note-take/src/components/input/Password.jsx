import React, { useState } from "react";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa6";

const Password = ({ value, onChange, placeholder }) => {
  const [isShowPassword, setShowPassword] = useState(false);
  return (
    <div className="flex items-center p-0   border-[1.5px] border-slate-300 rounded  hover:border-blue-500 transition duration-300 border- focus:border-blue-500 ">
      <input
        type={isShowPassword ? "text" : "password"}
        value={value}
        placeholder={placeholder || "Password"}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-transparent text-sm rounded px-5 py-3 outline-none  font-medium  "
        required
      />
      {isShowPassword ? (
        <FaRegEyeSlash
          size={20}
          className=" text-primary cursor-pointer mx-2"
          onClick={() => setShowPassword(!isShowPassword)}
        />
      ) : (
        <FaRegEye
          className=" text-primary cursor-pointer mx-2"
          size={20}
          onClick={() => setShowPassword(!isShowPassword)}
        />
      )}
    </div>
  );
};

export default Password;
