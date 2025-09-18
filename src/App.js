//import './App.css';

import { useEffect, useRef, useState } from "react";
import Banner from "./components/Banner";
import Header from "./components/header";
import {fetchProducts, getCategories} from "./api/fetchData";
import Category from "./components/Category";
import Product from "./components/Product";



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
    <div className="App">
      <Header/>
      <Banner title="Đây là trang sản phẩm" ActionCall="Tham gia ngay"/>



      <div className="container-fluid p-5">

      <div className="">
        <label htmlFor="sort" className="m-2">Sắp xếp</label>
        <select className="me-5" id="sort" onChange={handleSort}>
           <option defaultValue value="0">Mặc định</option> 
           <option value="1">Tăng dần theo giá</option>
           <option value="2">Giảm dần theo giá</option>
           <option value="3">Giảm giá ít nhất </option>
           <option value="4">Giảm giá nhiều nhất </option>
        </select>

        <label htmlFor="category" className="m-2">Lọc sản phẩm</label>
        <select className="" id="category" onChange={handleChangeCategory}>
           <option defaultValue value="0" >Tất cả sản phẩm</option> 
           {categories.map((item,index) => 
              <Category 
                  key={index} 
                  name={item} 
                  stt={index+1}/>
           )}
        </select>
      </div>


    
      <ul id="list" className="row ">
          {products.map(item => 
              <Product 
                  key={item.id} 
                  id={item.id} 
                  title={item.title} 
                  price={item.price} 
                  discountPercentage={item.discountPercentage} 
                  category={item.category}
                  url={item.images[0]}
              />
          )}
      </ul>
    </div>


    </div>
  );
}

export default App;
