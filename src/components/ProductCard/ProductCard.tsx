import "./ProductCard.css";
import { type Product } from "../../types/Product";
import {
  FaStar,
  FaStarHalfStroke,
  FaRegStar,
  FaCartShopping,
} from "react-icons/fa6";

type Props = {
  product: Product;
};

export default function ProductCard({ product }: Props) {
  const reviews = product.reviews;

  const average =
    reviews.length > 0
      ? reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length
      : 0;

  const rounded = Math.round(average * 2) / 2;

  const fullStars = Math.floor(rounded);
  const hasHalfStar = rounded % 1 !== 0;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  return (
    <div className="product-card">
      <img
        src={product.thumbnail}
        alt={product.title}
        className="product-image"
      />

      <div className="product-content">
        <h3 className="product-title">{product.title}</h3>

        <span className="product-rating">
          {[...Array(fullStars)].map((_, i) => (
            <FaStar key={`full-${i}`} />
          ))}
          {hasHalfStar && <FaStarHalfStroke />}
          {[...Array(emptyStars)].map((_, i) => (
            <FaRegStar key={`empty-${i}`} />
          ))}
          <span className="rating-count">({reviews.length})</span>
        </span>

        <div className="product-bottom">
          <span className="product-price">${product.price.toFixed(2)}</span>

          <button className="cart-btn">
            <FaCartShopping />
          </button>
        </div>
      </div>
    </div>
  );
}
