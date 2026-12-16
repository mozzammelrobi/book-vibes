import React, { createContext, useState } from "react";
import { toast } from "react-toastify";

export const BookContext = createContext();

const BookProvider = ({ children }) => {
  const [readLists, setReadLists] = useState([]);
  const [wishLists, setWishlists] = useState([]);

  const handleMarkAsRead = (currentBook) => {
    // step 1: store book id
    // step 2: where to store
    // step 3: make array or collection of id
    // step 4: if the book already exist then show alert or tost
    // step 5: if not exist then add

    const isExistBook = readLists.find(
      (book) => book.bookId === currentBook.bookId,
    );
    if (isExistBook) {
      toast.error(" book is already exist in Read list");
    } else {
      setReadLists([...readLists, currentBook]);
      toast.success(`${currentBook.bookName} is add to the Read List`);
    }
    // console.log(currentBook, storeBook)
  };
  const handleWishlist = (currentBook) => {
    // step 1: store book id
    // step 2: where to store
    // step 3: make array or collection of id
    // step 4: if the book already exist then show alert or tost
    // step 5: if not exist then add

    const isExistInReadList = readLists.find(
      (book) => book.bookId === currentBook.bookId,
    );

    if (isExistInReadList) {
      toast.error("Already exist in read list");
      return;
    }

    const isExistBook = wishLists.find(
      (book) => book.bookId === currentBook.bookId,
    );
    if (isExistBook) {
      toast.error(" book is already exist");
    } else {
      setWishlists([...wishLists, currentBook]);
      toast.success(`${currentBook.bookName} is add to the wish list`);
    }
    // console.log(currentBook, storeBook)
  };

  const data = {
    readLists,
    setReadLists,
    handleMarkAsRead,
    wishLists,
    setWishlists,
    handleWishlist,
  };

  return <BookContext.Provider value={data}>{children}</BookContext.Provider>;
};

export default BookProvider;
