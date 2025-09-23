import {Link} from "react-router-dom";

function ProductInfoPage({ data }) {
  // Nếu data là undefined, hiển thị thông báo
  if (!data) {
    return (
      <div className="container py-5 text-center">
        <div className="text-center mb-3">
          <Link to="/" className="btn btn-outline-primary">
            Quay lại trang chủ
          </Link>
        </div>
        <h2 className="text-danger">Không tìm thấy sản phẩm</h2>
      </div>
    );
  }

  // Tính giá sau giảm giá
  const discountedPrice = (data.price - (data.price * data.discountPercentage) / 100).toFixed(2);

  return (
    <div className="container py-5">
      <div className="text-center mb-3">
          <Link to="/" className="btn btn-outline-primary">
            Quay lại trang chủ
          </Link>
      </div>

      {/* Thông tin sản phẩm */}
      <div className="row g-4">
        {/* Hình ảnh sản phẩm */}
        <div className="col-md-6 text-center">
          <img
            src={data.images[0] || 'https://via.placeholder.com/400'}
            alt={data.title}
            className="img-fluid rounded shadow-sm"
            style={{ maxHeight: '400px', objectFit: 'cover', width: '100%' }}
          />
        </div>

        {/* Chi tiết sản phẩm */}
        <div className="col-md-6">
          <div className="list-group-item p-3">
            <h3 className="mb-3 text-center">{data.title}</h3>
            <p className="mb-2 text-center text-muted text-capitalize">{data.category}</p>
            <p className="mb-2 text-center">
              <span className="text-danger fw-bold">${discountedPrice}</span>
              {data.discountPercentage > 0 && (
                <span className="text-muted text-decoration-line-through ms-2">${data.price}</span>
              )}
            </p>
            <p className="mb-2 text-center">Giảm giá: {data.discountPercentage}%</p>
            <p className="mb-3 text-center">{data.description}</p>
            <div className="text-center">
              <button className="btn btn-primary">Thêm vào giỏ hàng</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductInfoPage;