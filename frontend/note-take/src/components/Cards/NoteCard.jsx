import React from "react";
import { MdCreate, MdDelete, MdOutlinePushPin } from "react-icons/md";

const NoteCard = ({
  isPinned,
  onPinNote,
  onEdit,
  onDelete,
  content,
  title,
  date,
  tags,
}) => {
  return (
    <div
      className="relative bg-gradient-to-br from-slate-700/70 to-slate-800/70 backdrop-blur-md border border-slate-600 rounded-xl p-6 shadow-2xl
                 transform transition-all duration-500 ease-in-out
                 hover:-translate-y-2 hover:shadow-purple-500/30 hover:shadow-2xl-strong"
    >
      {/* Pin Icon - Absolutely positioned for more control */}
      <MdOutlinePushPin
        size={24}
        onClick={onPinNote}
        className={`absolute top-4 right-4 cursor-pointer transition-colors duration-300
                    ${
                      isPinned
                        ? "text-blue-400  "
                        : "text-slate-400 hover:text-blue-300"
                    }`}
      />

      <div className="flex items-center justify-between mb-3 pr-8">
        {" "}
        {/* Added pr-8 to make space for pin icon */}
        <div>
          <h6 className="text-xl font-bold text-white mb-1">{title}</h6>
          <span className="text-sm text-green-400 font-medium">{date}</span>
        </div>
      </div>

      <p className="text-base text-slate-200 leading-relaxed mb-5">
        {content ? content.slice(0.4) : " "}
      </p>

      <div className="flex items-center justify-between">
        <div className="text-sm text-slate-400 font-semibold">
          {tags && tags.length > 0 ? (
            tags.map((tag, index) => (
              <span key={index} className="mr-2 last:mr-0">
                #{tag}
              </span>
            ))
          ) : (
            <span className="text-slate-500">No tags</span> // Fallback if no tags
          )}
        </div>
        <div className="flex items-center gap-3">
          <MdCreate
            className="text-slate-400 hover:text-green-400 transition-colors duration-300 transform hover:scale-110 cursor-pointer"
            size={22}
            onClick={onEdit}
          />
          <MdDelete
            className="text-slate-400 hover:text-red-400 transition-colors duration-300 transform hover:scale-110 cursor-pointer"
            size={22}
            onClick={onDelete}
          />
        </div>
      </div>
    </div>
  );
};

export default NoteCard;
