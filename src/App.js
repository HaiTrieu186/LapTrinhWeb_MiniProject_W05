
import { useEffect, useRef, useState } from "react";
import Banner from "./components/Banner";
import Header from "./components/header";
import {fetchProducts, getCategories} from "./api/fetchData";
import Category from "./components/Category";
import Product from "./components/Product";
import { Route, Routes } from "react-router-dom"; 
import ProductPage from "./components/ProductPage";
import ProductInfoPageWrapper from "./components/ProductInfoPageWrapper";


function App() {
  const originalProdct= useRef([]);
  const [products,setProducts]=useState([]);
  const [categories,setCategories]=useState([]);

  useEffect(()=>{
    const getData= async ()=>{
      const ProductData=await fetchProducts();
      const CategoriesData= getCategories(ProductData);
      originalProdct.current=ProductData;
      setCategories(CategoriesData)
      setProducts(ProductData); 

      //console.log(ProductData);
      // console.log(CategoriesData);
         
    }
    getData();
  },[])


  const handleChangeCategory= (e)=>{
      const index=e.target.value;
      //console.log(index + "cate");

      if (index==='0'){
        setProducts(originalProdct.current);
      } else
      
      {
      setProducts((prev)=>{
          const newList=originalProdct.current.filter((item)=> item.category===categories[index-1])
          return newList;
      })
      } 
  }

  const handleSort = (e)=>{
    const index=e.target.value;
    //console.log(index + "sort");

    if (index==='0'){
      setProducts(originalProdct.current);
    } else
    
    if (index==='1'){
      setProducts((prev)=>{
          const newList=[...prev];
          newList.sort((a,b)=> a.price-b.price);
          return newList;
      })
    } else

    if (index==='2'){
      setProducts((prev)=>{
          const newList=[...prev];
          newList.sort((a,b)=> b.price-a.price);
          return newList;
      })
    } else

    if (index==='3'){
      setProducts((prev)=>{
          const newList=[...prev];
          newList.sort((a,b)=> a.discountPercentage-b.discountPercentage);
          return newList;
      })
    } else

    {
      setProducts((prev)=>{
          const newList=[...prev];
          newList.sort((a,b)=> b.discountPercentage-a.discountPercentage);
          return newList;
      })
    }


  }



  return (
    <div>
      <Header/>
      <Banner title="Chào mừng đến bạn đến với trang sản phẩm" ActionCall={"Mua ngay !"}/>

      <Routes>
        <Route
           path="/"
           element={
            <ProductPage
                products={products} 
                categories={categories} 
                handleSort={handleSort} 
                handleChangeCategory={handleChangeCategory} 
            />
           }
        />

        <Route 
          path="/product/:id" 
          element={<ProductInfoPageWrapper products={products} />} 
        />
    </Routes>
    </div>
  );
}

export default App;
