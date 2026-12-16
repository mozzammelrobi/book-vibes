import React, { useContext } from "react";
import { BookContext } from "../../contex/BookContext";
import BookCard from "../../ui/BookCard/BookCard";

const ListedReadBook = () => {
  const {  readLists } = useContext(BookContext);
//   console.log("store book", storeBook);
if(readLists.length === 0){
    return (
        <div className="h-[50vh] flex items-center justify-center bg-gray-300">
            <h1 className="font-bold text-3xl">No Read list data Found</h1>
        </div>
    )
}
  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {readLists.map((book, ind) => (
          <BookCard key={ind} book={book} />
        ))}
      </div>
    </div>
  );
};

export default ListedReadBook;
