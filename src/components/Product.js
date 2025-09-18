function Product({title,price,discountPercentage,category,url}){
    return(
        <li className="list-group-item p-2 col-xxl-2 col-xl-3 col-md-4">
            <div className="text-center mx-1">
                <img src={url} alt="Ảnh sản phẩm" width="100%"/>
                <h3>{title}</h3>
                <p>Giá: {price}</p>
                <p>Giảm: {discountPercentage}% </p>
                <p>{category}</p>
            </div>
        </li>
    )
}

export default Product;