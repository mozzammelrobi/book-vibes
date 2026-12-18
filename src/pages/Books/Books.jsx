import React, { useContext, useState } from "react";
import { BookContext } from "../../contex/BookContext";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import ListedReadBook from "../../components/listedBooks/ListedReadBook";
import ListedWishBook from "../../components/listedBooks/ListedWishBook";

const Books = () => {
  const [sortingType, setSortingType] = useState("");
  const { storeBook, wishLists } = useContext(BookContext);
  //   console.log("store book", storeBook, wishLists);
  console.log(sortingType);

  return (
    <div className="container mx-auto my-3">
      <div className="flex items-center justify-center">
        <div className="dropdown dropdown-start">
          <div tabIndex={0} role="button" className="btn m-1">
            Sort By: {sortingType} ⬇️
          </div>
          <ul
            tabIndex={-1}
            className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm"
          >
            <li onClick={() => setSortingType("pages")}>
              <a>Pages</a>
            </li>
            <li onClick={() => setSortingType("rating")}>
              <a>Rating</a>
            </li>
          </ul>
        </div>
      </div>

      <Tabs>
        <TabList>
          <Tab>Read list</Tab>
          <Tab>Wish list</Tab>
        </TabList>

        <TabPanel>
          <ListedReadBook sortingType={sortingType} />
        </TabPanel>
        <TabPanel>
          <ListedWishBook sortingType={sortingType} />
        </TabPanel>
      </Tabs>
    </div>
  );
};

export default Books;
