import React from "react";
import { FaRegStar } from "react-icons/fa";
import { Link } from "react-router";

const BookCard = ({ book }) => {
  return (
    <Link
      to={`/bookDetails/${book.bookId}`}
      className="card bg-base-100 shadow-sm"
    >
      <figure className="p-6">
        <img
          className="rounded-xl h-[250px]"
          src={book.image}
          alt={book.bookName}
        />
      </figure>
      <div className="card-body">
        <div className="">
          {book.tags.map((tag, index) => (
            <p
              key={index}
              className="badge text-green-500 bg-green-100 font-bold mr-2.5"
            >
              {tag}
            </p>
          ))}
        </div>
        <h2 className="card-title text-2xl font-bold">{book.bookName}</h2>
        <p className="text-xl font-semibold">By: {book.author}</p>
        <p>pages:  {book.totalPages}</p>
        <div className="card-actions justify-between border-t border-dashed border-gray-300 pt-5">
          <div className="font-semibold">{book.category}</div>
          <div className="font-semibold flex items-center gap-2">
            {book.rating} <FaRegStar />
          </div>
        </div>
      </div>
    </Link>
  );
};

export default BookCard;
