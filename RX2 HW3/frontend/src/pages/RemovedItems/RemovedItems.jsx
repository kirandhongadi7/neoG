import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchRemovedItems } from "../../actions/inventoryActions";

const RemovedItems = () => {
  const dispatch = useDispatch();
  const { removedItems, loading, error } = useSelector((state) => state);

  useEffect(() => {
    dispatch(fetchRemovedItems());
  }, [dispatch]);

  const totalRemovedItems = removedItems.reduce(
    (sum, item) => sum + Number(item.itemQuantity || 0),
    0
  );

  return (
    <section className="page-card">
      <h1>Removed Items from Inventory</h1>
      <p className="subtitle">All items dispatched or removed from storage.</p>

      {loading && <p className="status-info">Loading removed items...</p>}
      {error && <p className="status-error">{error}</p>}

      {!loading && !error && (
        <>
          {removedItems.length === 0 ? (
            <p className="empty-state">No items removed from storage yet.</p>
          ) : (
            <ul className="item-list">
              {removedItems.map((item) => (
                <li key={item._id || `${item.itemName}-${item.itemQuantity}`}>
                  <span>{item.itemName}</span>
                  <span className="badge badge-removed">
                    {item.itemQuantity}
                  </span>
                </li>
              ))}
            </ul>
          )}

          <div className="total-box">
            <span>Total Removed Items:</span>
            <strong>{totalRemovedItems}</strong>
          </div>
        </>
      )}
    </section>
  );
};

export default RemovedItems;
