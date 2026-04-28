import "./ProductCard2.css";
import { type Product } from "../../types/Product";
import { FaStar, FaCartShopping } from "react-icons/fa6";

type Props = {
  product: Product;
  hover?: boolean;
};

export default function ProductCard2({ product, hover = true }: Props) {
  const reviews = product.reviews ?? [];

  const average =
    reviews.length > 0
      ? reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length
      : 0;

  const rounded = Math.round(average * 2) / 2;

  return (
    <div className={`product-card-2 ${!hover ? "no-hover" : ""}`}>
      <div className="product-image-wrapper-2">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="product-image-2"
        />
      </div>

      <div className="product-content-2">
        <div className="brand-wrapper-2">
          <span className="product-brand-2">
            {product.brand ? product.brand : "Generic"}
          </span>

          <div className="product-rating-2">
            <FaStar />
            <span className="rating-count-2">{rounded.toFixed(1)}</span>
          </div>
        </div>

        <h3 className="product-title-2">{product.title}</h3>

        <div className="product-bottom-2">
          <span className="product-price-2">${product.price.toFixed(2)}</span>

          <button className="cart-btn-2">
            <FaCartShopping />
          </button>
        </div>
      </div>
    </div>
  );
}
