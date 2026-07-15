import React, { useEffect, useState } from "react";
import Cards from "../components/Cards";
import axios from "axios";
import { API_URL } from "../config.js";

function Home() {
  const [freeBooks, setFreeBooks] = useState([]);

  useEffect(() => {
    const fetchFreeBooks = async () => {
      try {
        const response = await axios.get(`${API_URL}/api/books`);
        
        // free books only
        const filtered = response.data.filter(
          (book) =>
            book.category &&
            book.category.toLowerCase().trim() === "free"
        );

        setFreeBooks(filtered);
      } catch (error) {
        console.error("Error fetching free books:", error);
      }
    };

    fetchFreeBooks();
  }, []);

  return (
    <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 mt-20">
      <h1 className="font-semibold text-3xl pb-2 text-center text-pink-600">
        Free Books 📚
      </h1>
      <p className="pb-8 text-center text-gray-600">
        Explore our exclusive collection of <span className="text-pink-500">Free Books</span> and start reading today!
      </p>

      {/* ✅ Display filtered books */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {freeBooks.length > 0 ? (
          freeBooks.map((item) => <Cards key={item._id} item={item} />)
        ) : (
          <p className="text-center text-gray-500 col-span-4">
            No free books available right now.
          </p>
        )}
      </div>
    </div>
  );
}

export default Home;
