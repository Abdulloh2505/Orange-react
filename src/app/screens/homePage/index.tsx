import React, { useEffect } from "react";
import Statistics from "./Statistics";
import PopularDishes from "./PopularDishes";
import NewDishes from "./NewDishes";
import Advertisement from "./Advertisement";
import ActiveUsers from "./ActiveUsers";
import Events from "./Events";

import { useDispatch } from "react-redux";
import { Dispatch } from "@reduxjs/toolkit";
import { setNewDishes, setPopularDishes, setTopUsers } from "./slice";
import { Product } from "../../../lib/types/product";
import ProductService from "../../services/ProductServise";
import { ProductCollection } from "../../../lib/enums/product.enum";
import MemberService from "../../services/MemberServise";
import { Member } from "../../../lib/types/member";
import"../../../css/home.css";

/**  REDUX SLICE & SELECTOR */
const actionDispatch = (dispatch: Dispatch) => ({
  setPopularDishes: (data: Product[]) => dispatch(setPopularDishes(data)),
  setNewDishes: (data: Product[]) => dispatch(setNewDishes(data)),
  setTopUsers: (data: Member[]) => dispatch(setTopUsers(data))
});




 export default function HomePage() {
  const { setPopularDishes,setNewDishes, setTopUsers } = actionDispatch(useDispatch());
  // Selector : Store => Data biz saxlagan datani qabul qiladi



  

useEffect(() => {
   // Backendan =>Datani qabul qilib olamiz
   // Slice: Data => Store redaxga borib joylaydi
   const product = new ProductService();//yangi Objek yaratib oldik bu yerda
  product.getProducts({
    page: 1,
    limit: 4,
    order: "productViews",
    productCollection: ProductCollection.COFFEE,
  })
  .then(data => {
    setPopularDishes(data);
  })
  .catch(err => console.log(err));

   product.getProducts({
    page: 1,
    limit: 4,
    order: "createdAt",
    productCollection: ProductCollection.COFFEE,
  })
  .then(data => {
    setNewDishes(data);
  })
  .catch(err => console.log(err));

  const member = new MemberService();
  member.getTopUsers().then((data) => {
    setTopUsers(data);
  })

   .catch((err) => console.log(err));

}, []);


  return <div className={"homepage"} > 
  <Statistics/>
  <PopularDishes/>
  <NewDishes/>
  <Advertisement/>
  <ActiveUsers/>
  <Events/>
  </div>; 
}