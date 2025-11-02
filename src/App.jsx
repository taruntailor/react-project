import React from 'react'
import {Header} from './Componet/Header'
import {Footer} from './Componet/Footer'
import { Outlet } from 'react-router-dom'
import ShopContextProvider from './Store/Shopcontext'

export default function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
        <ShopContextProvider>
           <Header></Header>
              <Outlet></Outlet>
              <Footer></Footer>
          </ShopContextProvider>     
    </>
  )
}
