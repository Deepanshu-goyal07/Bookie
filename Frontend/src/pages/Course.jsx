import React, { useState, useEffect } from "react";
import Cards from "../components/Cards.jsx";
import { Link } from "react-router-dom";
import axios from "axios";
import { API_URL } from "../config.js";

function Course() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    const getBooks = async () => {
      try {
        const response = await axios.get(`${API_URL}/api/books`);
        setBooks(response.data);
      } catch (error) {
        console.error("Error fetching books:", error);
      }
    };
    getBooks();
  }, []);

  return (
    <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 mt-24">
      <h1 className="text-3xl font-semibold text-center mb-10">
        We are delighted that <span className="text-pink-500">You Visited Us!</span>
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {books.length > 0 ? (
          books.map((item) => <Cards key={item._id} item={item} />)
        ) : (
          <p className="text-center col-span-4 text-gray-500">Loading books...</p>
        )}
      </div>

      <div className="flex justify-center mt-10">
        <Link to="/">
          <button className="bg-pink-500 text-white px-4 py-2 rounded-md hover:bg-pink-600 transition duration-300">
            Back
          </button>
        </Link>
      </div>
    </div>
  );
}

export default Course;
