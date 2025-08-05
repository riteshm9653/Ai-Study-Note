import React, { useState } from "react";
import NoteCard from "../../components/Cards/NoteCard";
import { MdAdd } from "react-icons/md";
import Modal from "react-modal";
import AddEditNotes from "./AddEditNotes";

{
  /* 🤖 */
}
const Home = () => {
  const [openAddEditModal, setOpenAddEditModal] = useState(true);
  return (
    <>
      <div className="container mx-auto p-4">
        <div className=" grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-7 max-md:m-5 ">
          <NoteCard
            title={"Wake up at 6 pm "}
            date={"2-08-2025"}
            tags={["Work", "Personal"]}
            content={"you know Everything "}
            isPinned={true}
            onPinNote={() => console.log("Pin Note")}
            onEdit={() => console.log("Edit Note")}
            onDelete={() => console.log("Delete Note")}
          />
          <NoteCard />
          <NoteCard />
          <NoteCard />
          <NoteCard />
          <NoteCard />
        </div>
      </div>
      <button
        className="w-14 h-14 flex items-center justify-center rounded-full bg-blue-500 fixed bottom-4 right-4"
        onClick={() => {
          setOpenAddEditModal({
            isShown: true,
            type: "add",
            data: null,
          });
        }}
      >
        <MdAdd className="text-white text-[32px]" />
      </button>

      <Modal
        isOpen={openAddEditModal.isShown}
        onRequestClose={() => {}}
        style={{
          overlay: { backgroundColor: "rgba(0, 0, 0, 0.2)" },
        }}
        contentLabel=""
        className="w-[40%]  max-md:w-[80%] max-sm:w-[70%]   h-[60%] max-h-3/4   mx-auto bg-white rounded-md  shadow-lg  mt-14    p-6 overscroll-y-auto"
      >
        {" "}
        <AddEditNotes />
      </Modal>

      {/* 
      <button className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-500 fixed bottom-4 right-4">
        🤖
      </button> */}
    </>
  );
};

export default Home;
