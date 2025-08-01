import styles from "./ToDoItem.module.css";

const ToDoItem = ({ toDoItemName, toDoItemDate, deletebuttonhandler }) => {
  return (
    <div className="container text-center mt-2">
      <div className="row">
        <div className="col-4 ">
          <p className="w-100  pb-1">{toDoItemName}</p>
        </div>
        <div className="col-4 ">
          <p className="w-100 pb-1">{toDoItemDate}</p>
        </div>
        <div className="col-4 ">
          <button
            type="button"
            className={`btn btn-danger ${styles.deleteButton}`}
            onClick={() => deletebuttonhandler(toDoItemName)} // app wali file sy yahan aya hy or wohi pr define hy
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};
export default ToDoItem;
