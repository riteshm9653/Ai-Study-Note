import React, { useState } from "react";
import { MdClose } from "react-icons/md";

const AddEditNotes = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState([]);
  return (
    <div className="relative ">
      <button className="w-10 h-10  rounded-full absolute   bottom-full right-3 bg-slate-50 text-white flex items-center justify-center">
        <MdClose className="text-xl text-slate-500" size={24} />
      </button>
      <div className=" flex flex-col gap-2 mt-8 ">
        <label className="input-label text-red-500 uppercase">Title </label>
        <input
          type="text"
          className="text-2xl text-slate-400 font-semibold w-full p-2 border-b-2 bg-slate-100 border-slate-400 focus:outline-none focus:border-blue-500 rounded"
          placeholder="wake up at 6 am "
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>
      <div className="flex flex-col gap-2 mt-8 ">
        <label className="input-label text-red-500 uppercase">content </label>
        <textarea
          rows={3}
          type="text"
          className="text-2xl text-slate-950 font-semibold w-full p-2 border-b-2  bg-slate-100  border-slate-400 focus:outline-none focus:border-blue-500 rounded"
          placeholder="content..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        {/* <textarea
          type="text"
          placeholder="Write your note here..."
          classname="test-sm text-slate-900   border-b-4  bg-slate-50    border-slate-300 focus:outline-none focus:border-blue-500"
          id=""
          rows={10}
          value={content}
          onChange={(e) => setContent(e.target.value)}
        ></textarea> */}
      </div>
      <div className="">
        <label className="input-label text-red-500 uppercase">Tags </label>
      </div>
    </div>
  );
};

export default AddEditNotes;
