  import axios from "axios";
import { serverApi } from "../../lib/config";






class OrderService {
     private readonly path: string;//Bu yerda yangi STEAT oshdik nomi PATH
    
    //constraktor ichida biz PATH ni qiymatini shakilantirib oldik
     constructor(){
       this.path = serverApi; //server Api dan hosil qilib oldik bu bizga beckend linkini quyib beradi


     }

}
export default OrderService;