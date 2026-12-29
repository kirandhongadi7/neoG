import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchInventoryItems } from "../../actions/inventoryActions";

const Inventory = () => {
  const dispatch = useDispatch();
  const { inventory, loading, error } = useSelector((state) => state);

  useEffect(() => {
    dispatch(fetchInventoryItems());
  }, [dispatch]);

  const totalInventoryItems = inventory.reduce(
    (sum, item) => sum + Number(item.itemQuantity || 0),
    0
  );

  return (
    <section className="page-card">
      <h1>Inventory Items</h1>
      <p className="subtitle">All items currently added to storage.</p>

      {loading && <p className="status-info">Loading inventory items...</p>}
      {error && <p className="status-error">{error}</p>}

      {!loading && !error && (
        <>
          {inventory.length === 0 ? (
            <p className="empty-state">No items added to storage yet.</p>
          ) : (
            <ul className="item-list">
              {inventory.map((item) => (
                <li key={item._id || `${item.itemName}-${item.itemQuantity}`}>
                  <span>{item.itemName}</span>
                  <span className="badge">{item.itemQuantity}</span>
                </li>
              ))}
            </ul>
          )}

          <div className="total-box">
            <span>Total Inventory Items:</span>
            <strong>{totalInventoryItems}</strong>
          </div>
        </>
      )}
    </section>
  );
};

export default Inventory;
