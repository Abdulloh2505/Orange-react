  import { createSlice } from "@reduxjs/toolkit";
 import { OrdersPageState } from "../../../lib/types/screen";
 
 
 
  const initialState: OrdersPageState = {
     pausedOrders: [],
     processOrder: [],
     finishedOrders: [],
  };
 
  const ordersPageSlice = createSlice({
     name: "ordersPage",
     initialState,
     reducers: {
         setPausedOrders: (state, action ) => {
         state.pausedOrders = action.payload;
         },
         setProcessOrder: (state, action ) => {
         state.processOrder = action.payload;
         },
         setFinishedOrders: (state, action ) => {
         state.finishedOrders= action.payload;
         },
     },
  });
 
  export const {setPausedOrders, setProcessOrder, setFinishedOrders} =
  ordersPageSlice.actions;
 
 
   const OrdersPageReducer = ordersPageSlice.reducer;
   export default OrdersPageReducer;