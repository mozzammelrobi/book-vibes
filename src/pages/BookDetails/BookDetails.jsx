import React, { useContext, useState } from "react";
import { useLoaderData, useParams } from "react-router";
import { BookContext } from "../../contex/BookContext";

const BookDetails = () => {
  const books = useLoaderData();
  const { id } = useParams();
  // console.log(id)
  // console.log(books)
  const expectedBook = books.find((book) => book.bookId == id);
  //   console.log(expectedBook);
  const {
    bookId,
    bookName,
    author,
    image,
    review,
    totalPages,
    rating,
    category,
    tags,
    publisher,
    yearOfPublishing,
  } = expectedBook;

const {handleMarkAsRead, handleWishlist, storeBook: readLists} = useContext(BookContext)
// console.log('store book',readLists,)




  return (
    <div className="my-9 grid grid-cols-2 bg-base-100 shadow-sm container mx-auto">
      <figure className="rounded-xl flex items-center justify-center bg-gray-100">
        <img src={image} alt="Album" className="h-[400px]" />
      </figure>
      <div className="card-body">
        <h2 className="card-title text-2xl">{bookName}</h2>
        <h2 className="card-title">By: {author}</h2>
        <p className="py-2 border-y">{category}</p>
        <p>{review}</p>
        <div>
          {tags.map((tag, index) => (
            <p
              key={index}
              className="badge text-green-500 bg-green-100 font-bold mr-2.5"
            >
              {tag}
            </p>
          ))}
        </div>
        <div className=" border-t">
          <div className="flex justify-between gap-4">
            <span>Number of pages:  </span> <span className="font-bold">{totalPages}</span>
          </div>
          <div className="flex justify-between gap-4">
            <span>Publisher:</span> <span className="font-bold">{publisher}</span>
          </div>
          <div className="flex justify-between gap-4">
            <span>Year of publisher: </span> <span className="font-bold">{yearOfPublishing}</span>
          </div>
          <div className="flex justify-between gap-4">
            <span>Rating: </span> <span className="font-bold">{rating}</span>
          </div>
         <div className="flex items-center gap-4">
           <button 
           onClick={() => handleMarkAsRead(expectedBook)}
            className="btn ">Mark ad Read</button>
           <button 
           onClick={() => handleWishlist(expectedBook)}
           className="btn btn-primary">Add to Wish lists</button>
         </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;
