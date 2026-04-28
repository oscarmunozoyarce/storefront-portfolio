import "./ProductDisplay.css";
import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState, useMemo } from "react";
import axios from "axios";
import {
  FaAngleRight,
  FaCartPlus,
  FaClipboard,
  FaHeart,
  FaRegCircleCheck,
  FaRegStar,
  FaShieldHalved,
  FaStar,
  FaStarHalfStroke,
  FaTruck,
  FaChevronDown,
  FaCircleXmark,
  FaEnvelope,
} from "react-icons/fa6";
import type { Product } from "../../types/Product";

export default function ProductDisplay() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState<Product | null>(null);
  const [selectedImage, setSelectedImage] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [openSection, setOpenSection] = useState<string | null>(null);

  const toggleSection = (section: string) => {
    setOpenSection((prev) => (prev === section ? null : section));
  };

  useEffect(() => {
    if (!id) return;

    const fetchProduct = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`https://dummyjson.com/products/${id}`);
        const data: Product = res.data;
        setProduct(data);
        setSelectedImage(data.images?.[0] || data.thumbnail || "");
        setError(null);
      } catch {
        setError("failed to fetch product");
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const reviewCount = product?.reviews?.length ?? 0;

  const discountedPrice = useMemo(() => {
    if (!product) return "0.00";
    return (
      product.price -
      product.price * (product.discountPercentage / 100)
    ).toFixed(2);
  }, [product]);

  const renderStars = (rating: number) => {
    const stars = [];
    const full = Math.floor(rating);
    const hasHalf = rating % 1 >= 0.5;

    for (let i = 0; i < full; i++) stars.push(<FaStar key={`f-${i}`} />);
    if (hasHalf) stars.push(<FaStarHalfStroke key="h" />);

    const empty = 5 - (full + (hasHalf ? 1 : 0));
    for (let i = 0; i < empty; i++) stars.push(<FaRegStar key={`e-${i}`} />);

    return stars;
  };

  const decrease = () => setQuantity((prev) => (prev > 1 ? prev - 1 : 1));
  const increase = () => setQuantity((prev) => (prev < 99 ? prev + 1 : 99));

  const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number(e.target.value);
    if (value >= 1 && value <= 99) setQuantity(value);
  };

  if (loading) return <div className="product-display">loading...</div>;
  if (error) return <div className="product-display">{error}</div>;
  if (!product) return null;

  return (
    <div className="product-display">
      {/* CATEGORY BREADCRUMB */}
      <div className="list-category-wrapper">
        <div
          className="list-category-home"
          onClick={() => navigate("/products")}
        >
          All Products
        </div>

        <FaAngleRight className="list-category-icon" />

        <div
          className="list-category-name"
          onClick={() => navigate(`/products/category/${product.category}`)}
        >
          {product.category
            ? product.category
                .replace(/-/g, " ")
                .split(" ")
                .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                .join(" ")
            : "Uncategorized"}
        </div>
      </div>

      {/* PRODUCT */}
      <div className="product-display-container">
        <div className="product-display-images">
          <img
            src={selectedImage}
            alt={product.title}
            className="product-display-main-image"
          />

          <div className="product-display-gallery">
            {(product.images ?? []).map((img, index) => (
              <img
                key={index}
                src={img}
                alt={`${product.title}-${index}`}
                className={`product-display-gallery-image ${
                  selectedImage === img ? "active" : ""
                }`}
                onClick={() => setSelectedImage(img)}
              />
            ))}
          </div>
        </div>

        <div className="product-display-info">
          <p className="product-display-brand">{product.brand}</p>
          <h1>{product.title}</h1>

          <div className="product-display-rating">
            <div className="stars">{renderStars(product.rating)}</div>
            <span>
              {product.rating.toFixed(1)} ({reviewCount}{" "}
              {reviewCount === 1 ? "review" : "reviews"})
            </span>
          </div>

          <p className="product-display-description">{product.description}</p>

          <div className="product-display-price">
            <span className="price">${discountedPrice}</span>
            <span className="original-price">${product.price}</span>
            <span className="discount">-{product.discountPercentage}%</span>
          </div>

          <div
            className={`product-stock ${
              product.stock === 0 ? "out" : product.stock < 10 ? "low" : "in"
            }`}
          >
            {product.stock === 0 ? <FaCircleXmark /> : <FaRegCircleCheck />}
            {product.stock === 0
              ? "Out of Stock"
              : product.stock < 10
                ? "Low Stock"
                : "In Stock"}
          </div>

          <div className="product-buy-wrapper">
            {product.stock > 0 && (
              <>
                <div className="product-quantity">
                  <button type="button" onClick={decrease}>
                    −
                  </button>
                  <input
                    type="number"
                    min="1"
                    max="99"
                    value={quantity}
                    onChange={handleQuantityChange}
                  />
                  <button type="button" onClick={increase}>
                    +
                  </button>
                </div>
                <div className="product-buy">
                  <FaCartPlus />
                  Add to Cart
                </div>{" "}
              </>
            )}

            {product.stock === 0 && (
              <div className="product-buy">
                <FaEnvelope />
                Notify Me
              </div>
            )}

            <div className="product-buy wishlist">
              <FaHeart />
              Add to Wishlist
            </div>
          </div>

          {/* ACCORDION */}
          <div className="product-display-extra">
            {[
              {
                key: "shipping",
                icon: <FaTruck />,
                title: "Shipping",
                content: product.shippingInformation,
              },
              {
                key: "warranty",
                icon: <FaShieldHalved />,
                title: "Warranty",
                content: product.warrantyInformation,
              },
              {
                key: "returns",
                icon: <FaClipboard />,
                title: "Return Policy",
                content: product.returnPolicy,
              },
            ].map((section) => (
              <div key={section.key} className="extra-item">
                <div
                  className={`extra-header ${
                    openSection === section.key ? "active" : ""
                  }`}
                  onClick={() => toggleSection(section.key)}
                >
                  <div className="extra-header-left">
                    {section.icon}
                    <span>{section.title}</span>
                  </div>

                  <FaChevronDown
                    className={`extra-chevron ${
                      openSection === section.key ? "rotate" : ""
                    }`}
                  />
                </div>

                <div
                  className={`extra-content ${
                    openSection === section.key ? "open" : ""
                  }`}
                >
                  <p>{section.content}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* REVIEWS */}
      <div className="product-display-reviews">
        <h2>reviews ({reviewCount})</h2>

        {(product.reviews ?? []).map((review, index) => (
          <div key={index} className="review-card">
            <div className="review-header">
              <strong>{review.reviewerName}</strong>
              <div className="stars">{renderStars(review.rating)}</div>
            </div>
            <p>{review.comment}</p>
            <small>{new Date(review.date).toLocaleDateString()}</small>
          </div>
        ))}
      </div>
    </div>
  );
}
