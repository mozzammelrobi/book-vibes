import React, { useContext } from "react";
import { BookContext } from "../../contex/BookContext";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import ListedReadBook from "../../components/listedBooks/ListedReadBook";
import ListedWishBook from "../../components/listedBooks/ListedWishBook";

const Books = () => {
  const { storeBook, wishLists } = useContext(BookContext);
  console.log("store book", storeBook, wishLists);

  return (
    <div className="container mx-auto">

      <Tabs>
        <TabList>
          <Tab>Read list</Tab>
          <Tab>Wish list</Tab>
        </TabList>

        <TabPanel>
          <ListedReadBook />
        </TabPanel>
        <TabPanel>
         <ListedWishBook />
        </TabPanel>
      </Tabs>
    </div>
  );
};

export default Books;
