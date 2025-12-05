import React, { useEffect } from "react";
import Statistics from "./Statistics";
import PopularDishes from "./PopularDishes";
import NewDishes from "./NewDishes";
import Advertisement from "./Advertisement";
import ActiveUsers from "./ActiveUsers";
import Events from "./Events";
import"../../../css/home.css";

 export default function HomePage() {
  // Selector : Store => Data biz saxlagan datani qabul qiladi

useEffect(() => {
   // Backendan =>Datani qabul qilib olamiz

   // Slice: Data => Store redaxga borib joylaydi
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