import axios from 'axios';
import React, { createContext, useEffect, useReducer } from 'react'
export const Shopcontext= createContext()

const ShopContextProvider =({children})=>{

 const productReducer = (state, action) => {
    if (action.type == "view") {
      state = action.data;
    }
    return state;
  };
  const [products,dispather]=useReducer(productReducer,[]);

  useEffect(()=>{
    axios
     .get("https://fakestoreapi.com/products")
     .then((result)=>{
      const payload ={
        type:"view",
        data: result.data,
      };
           dispather(payload);
     }).catch((err)=>{
      console.log(err);
     })

  },[])
  return(
    <>
    <Shopcontext.Provider value={{products}} >{children}</Shopcontext.Provider>
    </>
  )
}
export default ShopContextProvider;
