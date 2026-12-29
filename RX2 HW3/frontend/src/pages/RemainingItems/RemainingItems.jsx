import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchInventoryItems,
  fetchRemovedItems,
} from "../../actions/inventoryActions";

const RemainingItems = () => {
  const dispatch = useDispatch();
  const { inventory, removedItems, loading, error } = useSelector(
    (state) => state
  );

  useEffect(() => {
    dispatch(fetchInventoryItems());
    dispatch(fetchRemovedItems());
  }, [dispatch]);

  const totalAdded = inventory.reduce(
    (sum, item) => sum + Number(item.itemQuantity || 0),
    0
  );
  const totalRemoved = removedItems.reduce(
    (sum, item) => sum + Number(item.itemQuantity || 0),
    0
  );
  const totalRemaining = totalAdded - totalRemoved;

  return (
    <section className="page-card">
      <h1>Remaining Items in Inventory</h1>
      <p className="subtitle">
        Summary of added, removed, and remaining stock.
      </p>

      {loading && <p className="status-info">Calculating remaining items...</p>}
      {error && <p className="status-error">{error}</p>}

      {!loading && !error && (
        <div className="summary-grid">
          <div className="summary-card">
            <span>Total Added</span>
            <strong>{totalAdded}</strong>
          </div>
          <div className="summary-card">
            <span>Total Removed</span>
            <strong>{totalRemoved}</strong>
          </div>
          <div className="summary-card summary-highlight">
            <span>Inventory Total (Remaining)</span>
            <strong>{totalRemaining}</strong>
          </div>
        </div>
      )}
    </section>
  );
};

export default RemainingItems;
