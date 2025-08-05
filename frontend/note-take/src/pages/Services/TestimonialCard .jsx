// src/components/TestimonialCard.jsx
import React from "react";
import StarRating from "./StarRating";

const TestimonialCard = ({ avatar, name, rating, text }) => {
  return (
    <div
      className="bg-octocat-gray rounded-xl p-4 flex items-start space-x-4 mb-4 cursor-pointer 
                 shadow-md hover:shadow-lg transform hover:scale-105 hover:-translate-y-1 
                 transition duration-300 ease-in-out"
    >
      <img
        src={avatar}
        alt={name}
        className="w-12 h-12 rounded-full object-cover"
      />
      <div className="flex-1">
        <h3 className="text-white text-base font-semibold">{name}</h3>
        <StarRating rating={rating} />
        <p className="text-octocat-light-gray text-sm mt-1 leading-relaxed">
          {text}
        </p>
      </div>
    </div>
  );
};

export default TestimonialCard;
