import Category from "./Category";
import Product from "./Product";

function ProductPage({ products, categories, handleSort, handleChangeCategory }) {
  return (
    <div className="container-fluid p-5">
      <div className="">
        {/* select lọc, sắp xếp */}
        <label htmlFor="sort" className="m-2">Sắp xếp</label>
        <select className="me-5" id="sort" onChange={handleSort}>
          <option defaultValue value="0">Mặc định</option> 
          <option value="1">Tăng dần theo giá</option>
          <option value="2">Giảm dần theo giá</option>
          <option value="3">Giảm giá ít nhất </option>
          <option value="4">Giảm giá nhiều nhất </option>
        </select>

        <label htmlFor="category" className="m-2">Lọc sản phẩm</label>
        <select id="category" onChange={handleChangeCategory}>
          <option defaultValue value="0">Tất cả sản phẩm</option> 
          {categories.map((item,index) => 
            <Category key={index} name={item} stt={index+1}/>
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
  );
}

export default ProductPage;