import React from "react";
import { FaMagnifyingGlass } from "react-icons/fa6";
import { IoMdClose } from "react-icons/io";
const SearchBar = ({ value, onchange, handleSearch, onclearnSearch }) => {
  return (
    <div className="flex items-center bg-slate-100 shadow-md rounded-lg p-2 max-w-md mx-auto mt-4 w-40  sm:w-60  md:w-80 lg:w-96 px-4   focus:outline-none focus:ring-2 focus:ring-blue-500  ">
      <input
        type="text"
        placeholder="Search Notes...."
        className="text-xl px-4 py-2 outline-none rounded-md   bg-transparent  m-auto w-full"
        value={value}
        onChange={onchange}
      />
      {value && (
        <IoMdClose
          size={24}
          className="text-slate-500  text-xl cursor-pointer hover:text-slate-900   "
          onClick={onclearnSearch}
        />
      )}

      <FaMagnifyingGlass
        size={24}
        className="text-slate-500  test-xl cursor-pointer hover:text-slate-900"
        onClick={handleSearch}
      />
    </div>
  );
};

export default SearchBar;
