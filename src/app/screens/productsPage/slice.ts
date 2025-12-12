  import { createSlice } from "@reduxjs/toolkit";
 import { ProductsPageStatte } from "../../../lib/types/screen";
 
 
 
  const initialState: ProductsPageStatte = {
     restaurant: null,
     chosenProduct: null,
     products: [],
 
  };
 
 
  const productsPageSlice = createSlice({
     name: "productsPage",
     initialState,
     reducers: {
         setRestaurant: (state, action) => {
             state.restaurant = action.payload;
         },
 
           setChosenProduct: (state, action) => {
             state.chosenProduct = action.payload;
         },
 
           setProducts: (state, action) => {
             state.products = action.payload;
         },
     },
  });
 
  export const { setRestaurant,setChosenProduct, setProducts } = 
  productsPageSlice.actions;
 
 
  const ProductsPageReducer = productsPageSlice.reducer;
  export default ProductsPageReducer;