import React, { useContext, useEffect, useState } from "react";
import { BookContext } from "../../contex/BookContext";
import BookCard from "../../ui/BookCard/BookCard";

const ListedReadBook = ({ sortingType }) => {
  const { readLists } = useContext(BookContext);

  const [filterReadLists, setFilterReadLists] = useState(readLists);

  useEffect(() => {
    if (sortingType) {
      if (sortingType === "pages") {
        const sortedData = [...readLists].sort(
          (a, b) => a.totalPages - b.totalPages,
        );
        setFilterReadLists(sortedData);
        console.log("sorted data ", sortedData);
      } else if (sortingType === "rating") {
        const sortedData = [...readLists].sort((a, b) => a.rating - b.rating);
        setFilterReadLists(sortedData);
      }
    }
  }, [sortingType]);

  if (filterReadLists.length === 0) {
    return (
      <div className="h-[50vh] flex items-center justify-center bg-gray-300">
        <h1 className="font-bold text-3xl">No Read list data Found</h1>
      </div>
    );
  }
  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {filterReadLists.map((book, ind) => (
          <BookCard key={ind} book={book} />
        ))}
      </div>
    </div>
  );
};

export default ListedReadBook;
