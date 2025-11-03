import React from "react";

const Cards = ({ item }) => {
  return (
    <div className=" card bg-base-100 w-80 shadow-md hover:shadow-lg transition-shadow duration-300 mx-auto my-4 hover:scale-90 dark:bg-slate-900 dark:border">
      <figure className="px-4 pt-4">
        <img
          src={item.image}
          alt={item.name}
          className="rounded-xl h-48 w-full object-cover"
        />
      </figure>

      <div className="card-body items-center text-center">
        <h2 className="card-title text-lg font-semibold">{item.name}</h2>
        <p className="text-sm text-gray-600">{item.title}</p>

        <div className="card-actions justify-between w-full mt-2 flex items-center gap-4">
          <div className="badge badge-outline">{item.category}</div>
          <div className="badge badge-secondary px-2 py-2">
            Buy Now
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cards;
