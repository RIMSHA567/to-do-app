import { useState } from "react";
import styles from "./AddContainer.module.css";

const AddContainer = ({ addnewitem }) => {
  const [newname, setnewname] = useState("");
  const [newdate, setnewdate] = useState("");

  const handleInputChange = (event) => {
    setnewname(event.target.value);
  };

  const handleDateChange = (event) => {
    setnewdate(event.target.value);
  };

  const preaddnewitem = (newname, newdate) => {
    addnewitem(newname, newdate);
    setnewname("");
    setnewdate("");
  };

  return (
    <div className="container text-center">
      <div className="row">
        <div className="col-4">
          <input
            type="text"
            placeholder="Enter Food Items"
            className={`form-control text-center ${styles.nameInput}`}
            value={newname}
            onChange={handleInputChange}
          />
        </div>
        <div className="col-4">
          <input
            type="date"
            className={`form-control text-center ${styles.dateInput}`}
            value={newdate}
            onChange={handleDateChange}
          />
        </div>
        <div className="col-4">
          <button
            type="button"
            className={`btn btn-success ${styles.deleteButton}`}
            onClick={() => preaddnewitem(newname, newdate)}
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddContainer;
