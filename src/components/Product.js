import { Link } from "react-router-dom";

function Product({id,title,price,discountPercentage,category,url}){
    return(
        <li className="list-group-item p-2 col-xxl-2 col-xl-3 col-md-4">
            <Link to={`/product/${id}`} className="text-decoration-none text-dark">
                <div className="text-center mx-1">
                    <img src={url} alt="Ảnh sản phẩm" width="100%"/>
                    <h3>{title}</h3>
                    <p>Giá: {price}</p>
                    <p>Giảm: {discountPercentage}% </p>
                    <p>{category}</p>
                </div>
            </Link>
        </li>
    )
}

export default Product;