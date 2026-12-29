const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

export const ADD_INVENTORY_SUCCESS = "ADD_INVENTORY_SUCCESS";
export const REMOVE_INVENTORY_SUCCESS = "REMOVE_INVENTORY_SUCCESS";
export const FETCH_INVENTORY_SUCCESS = "FETCH_INVENTORY_SUCCESS";
export const FETCH_REMOVED_ITEMS_SUCCESS = "FETCH_REMOVED_ITEMS_SUCCESS";
export const INVENTORY_LOADING = "INVENTORY_LOADING";
export const INVENTORY_ERROR = "INVENTORY_ERROR";
export const CLEAR_MESSAGE = "CLEAR_MESSAGE";

export const addInventoryItem = (entry) => async (dispatch) => {
  dispatch({ type: INVENTORY_LOADING });
  try {
    const response = await fetch(`${API_BASE_URL}/add-to-store`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(entry),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Failed to add item to storage.");
    }

    dispatch({ type: ADD_INVENTORY_SUCCESS, payload: data });
  } catch (error) {
    dispatch({ type: INVENTORY_ERROR, payload: error.message });
  }
};

export const removeInventoryItem = (entry) => async (dispatch) => {
  dispatch({ type: INVENTORY_LOADING });
  try {
    const response = await fetch(`${API_BASE_URL}/remove-from-store`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(entry),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Failed to remove item from storage.");
    }

    dispatch({ type: REMOVE_INVENTORY_SUCCESS, payload: data });
  } catch (error) {
    dispatch({ type: INVENTORY_ERROR, payload: error.message });
  }
};

export const fetchInventoryItems = () => async (dispatch) => {
  dispatch({ type: INVENTORY_LOADING });
  try {
    const response = await fetch(`${API_BASE_URL}/storage-items`);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Failed to fetch storage items.");
    }

    dispatch({ type: FETCH_INVENTORY_SUCCESS, payload: data });
  } catch (error) {
    dispatch({ type: INVENTORY_ERROR, payload: error.message });
  }
};

export const fetchRemovedItems = () => async (dispatch) => {
  dispatch({ type: INVENTORY_LOADING });
  try {
    const response = await fetch(`${API_BASE_URL}/dispatched-from-store`);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Failed to fetch removed items.");
    }

    dispatch({ type: FETCH_REMOVED_ITEMS_SUCCESS, payload: data });
  } catch (error) {
    dispatch({ type: INVENTORY_ERROR, payload: error.message });
  }
};

export const clearMessage = () => ({
  type: CLEAR_MESSAGE,
});
