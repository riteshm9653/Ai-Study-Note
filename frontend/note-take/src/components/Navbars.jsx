import React, { useState } from "react";
import SearchBar from "./SearchBar/SearchBar";
import ProfileInfo from "./Cards/ProfileInfo";
import { useNavigate, Link } from "react-router-dom";

const Navbars = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();
  const handleSearch = (query) => {
    // Handle search logic here
    console.log("Searching for:", query);
  };

  const clearSearch = () => {
    setSearchQuery("");
  };
  const onLogoOut = () => {
    // localStorage.removeItem("token");
    navigate("/login");
  };
  return (
    <div className="bg-white shadow-md p-4 flex  items-center justify-between px-4">
      <Link to="/">
        <h2 className=" text-xl font-bold  my-4  sm:text-4xl md:text-xl lg:text-2xl text-slate-900">
          <span className="text-slate-500">OG </span> Note
        </h2>
      </Link>
      <SearchBar
        value={searchQuery}
        onchange={(e) => setSearchQuery(e.target.value)}
        handleSearch={() => handleSearch(searchQuery)}
        onclearnSearch={clearSearch}
      />
      <ProfileInfo onLogoOut={onLogoOut} />
    </div>
  );
};

export default Navbars;
