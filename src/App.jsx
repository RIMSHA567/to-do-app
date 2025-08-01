import "./App.css";
import Name from "./components/Name";
import AddContainer from "./components/AddContainer";
import EmptyMessage from "./components/EmptyMessage";
import ItemsContainer from "./components/ItemsContainer";
import { useState } from "react";

function App() {
  // const toDoItemsArray = [
  //     {
  //       name: "biscuit",
  //       date: "2025-07-15",
  //     },
  //     {
  //       nam  e: "apple",
  //       date: "2023-07-15",
  //     },
  //     {
  //       name: "orange",
  //       date: "2022-07-15",
  //     },
  //   ];

  const [toDoItemsArray, settoDoItemsArray] = useState([]);

  const addnewitem = (newname, newdate) => {
    const newtoDoItemsArray = [
      { name: newname, date: newdate },
      ...toDoItemsArray,
    ];
    settoDoItemsArray(newtoDoItemsArray);
  };

  const deletebuttonhandler = (deleteditem) => {
    //filter method array deta hy us ki jo condition satisfied karta hy
    const afterdeletionItemsArray = toDoItemsArray.filter(
      (item) => item.name !== deleteditem
    );
    settoDoItemsArray(afterdeletionItemsArray); // ab toDoItemsArray is my jis pr click kiya hy us ky ilawa sary elements a gaeeen gy or pora compponent repaint ho ga.
  };

  return (
    <>
      <div className="mainContainer">
        <Name></Name>
        <AddContainer addnewitem={addnewitem}></AddContainer>
        {toDoItemsArray.length === 0 && <EmptyMessage></EmptyMessage>}
        <ItemsContainer
          toDoItemsArray={toDoItemsArray}
          deletebuttonhandler={deletebuttonhandler}
        ></ItemsContainer>
      </div>
    </>
  );
}

export default App;
