import axios from "axios";
import { serverApi } from "../../lib/config";
import { Product, ProductInquiry } from "../../lib/types/product";



 class ProductService {
 private readonly path: string;//Bu yerda yangi STEAT oshdik nomi PATH

//constraktor ichida biz PATH ni qiymatini shakilantirib oldik
 constructor(){
   this.path = serverApi; //server Api dan hosil qilib oldik bu bizga beckend linkini quyib beradi
 }

 public async getProducts(input: ProductInquiry): Promise<Product[]> {
    try{
     let url =`${this.path}/product/all?order=${input.order}&page=${input.page}&limit=${input.limit}`;
  if(input.productCollection) url += `&productCollection=${input.productCollection}`;
  if(input.search) url += `&search=${input.search}`;


   const result = await axios.get(url);

   console.log("getProducts:", result);


   return result.data;
    } catch(err) {
        console.log("Error, getProducts:", err);
        throw err;
    }
 }

public async getProduct(productId: string) : Promise<Product>{
    try{
   const url = `${this.path}/product/${productId}`;
   const result = await axios.get(url, {withCredentials: true});

     console.log("getProduct:", result);

     return result.data;

    } catch(err) {
        console.log("Error, getProduct:", err);
        throw err;
    }
}

 }

 export default ProductService; //tashqariga export qildik buni