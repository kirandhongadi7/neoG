import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addInventoryItem,
  removeInventoryItem,
  clearMessage,
} from "../../actions/inventoryActions";

const Home = () => {
  const [itemName, setItemName] = useState("");
  const [itemQuantity, setItemQuantity] = useState("");
  const [entryType, setEntryType] = useState("Add to storage");

  const dispatch = useDispatch();
  const { loading, error, successMessage } = useSelector((state) => state);

  useEffect(() => {
    return () => {
      dispatch(clearMessage());
    };
  }, [dispatch]);

  const handleSubmit = (event) => {
    event.preventDefault();

    const trimmedName = itemName.trim();
    const quantity = Number(itemQuantity);

    if (!trimmedName || Number.isNaN(quantity) || quantity <= 0) {
      return;
    }

    const entry = {
      itemName: trimmedName,
      itemQuantity: quantity,
      entryType,
    };

    if (entryType === "Add to storage") {
      dispatch(addInventoryItem(entry));
    } else {
      dispatch(removeInventoryItem(entry));
    }

    setItemName("");
    setItemQuantity("");
    setEntryType("Add to storage");
  };

  return (
    <section className="page-card">
      <h1>Inventory Admin App</h1>
      <p className="subtitle">
        Add new stock or record dispatched items using the form below.
      </p>

      <form onSubmit={handleSubmit} className="inventory-form">
        <div className="form-group">
          <label htmlFor="itemName">Item Name</label>
          <input
            id="itemName"
            type="text"
            placeholder="e.g. Notebooks"
            value={itemName}
            onChange={(e) => setItemName(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="itemQuantity">Item Quantity</label>
          <input
            id="itemQuantity"
            type="number"
            min="1"
            placeholder="e.g. 10"
            value={itemQuantity}
            onChange={(e) => setItemQuantity(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="entryType">Entry Type</label>
          <select
            id="entryType"
            value={entryType}
            onChange={(e) => setEntryType(e.target.value)}
          >
            <option value="Add to storage">Add to storage</option>
            <option value="Remove from storage">Remove from storage</option>
          </select>
        </div>

        <button type="submit" className="btn-primary" disabled={loading}>
          {loading ? "Submitting..." : "Add Item Data"}
        </button>
      </form>

      {successMessage && <p className="status-success">{successMessage}</p>}
      {error && <p className="status-error">{error}</p>}
    </section>
  );
};

export default Home;
