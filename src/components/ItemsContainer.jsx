import ToDoItem from "./ToDoItem";
const ItemsContainer = ({ toDoItemsArray, deletebuttonhandler }) => {
  return (
    <>
      {toDoItemsArray.map((toDoItem) => (
        <ToDoItem
          toDoItemName={toDoItem.name}
          toDoItemDate={toDoItem.date}
          key={toDoItem.name}
          deletebuttonhandler={deletebuttonhandler}
        ></ToDoItem>
      ))}
    </>
  );
};
export default ItemsContainer;
