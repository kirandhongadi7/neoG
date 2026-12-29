import {
  ADD_INVENTORY_SUCCESS,
  REMOVE_INVENTORY_SUCCESS,
  FETCH_INVENTORY_SUCCESS,
  FETCH_REMOVED_ITEMS_SUCCESS,
  INVENTORY_LOADING,
  INVENTORY_ERROR,
  CLEAR_MESSAGE,
} from "../actions/inventoryActions";

const initialState = {
  inventory: [],
  removedItems: [],
  loading: false,
  error: null,
  successMessage: null,
};

const inventoryReducer = (state = initialState, action) => {
  switch (action.type) {
    case INVENTORY_LOADING:
      return {
        ...state,
        loading: true,
        error: null,
        successMessage: null,
      };
    case ADD_INVENTORY_SUCCESS:
      return {
        ...state,
        loading: false,
        inventory: [action.payload, ...state.inventory],
        successMessage: "Item added to storage successfully.",
      };
    case REMOVE_INVENTORY_SUCCESS:
      return {
        ...state,
        loading: false,
        removedItems: [action.payload, ...state.removedItems],
        successMessage: "Item removed from storage successfully.",
      };
    case FETCH_INVENTORY_SUCCESS:
      return {
        ...state,
        loading: false,
        inventory: action.payload,
      };
    case FETCH_REMOVED_ITEMS_SUCCESS:
      return {
        ...state,
        loading: false,
        removedItems: action.payload,
      };
    case INVENTORY_ERROR:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    case CLEAR_MESSAGE:
      return {
        ...state,
        error: null,
        successMessage: null,
      };
    default:
      return state;
  }
};

export default inventoryReducer;
