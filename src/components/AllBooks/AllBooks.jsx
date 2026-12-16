import React, { use } from "react";
import BookCard from "../../ui/BookCard/BookCard";


const bookPromise = fetch("/booksData.json").then((res) => res.json());

const AllBooks = () => {
  const books = use(bookPromise);
  // console.log(books);
  return (
    <div className="my-10 container mx-auto">
      <h2 className="text-2xl text-center font-semibold">Books</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {books.map((book, index) => <BookCard key={index} book={book} /> )}
      </div>
    </div>
  );
};

export default AllBooks;
