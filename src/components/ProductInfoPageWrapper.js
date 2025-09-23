import { useParams } from "react-router-dom";
import ProductInfoPage from "./Product_Info_Page";


function ProductInfoPageWrapper({ products }) {
  const { id } = useParams(); // lấy id từ URL
  const product = products.find(p => p.id === parseInt(id)); // tìm sản phẩm trong danh sách

  return <ProductInfoPage data={product} />;
}

export default ProductInfoPageWrapper;