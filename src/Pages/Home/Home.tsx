import "./Home.css";
import Carousel from "../../components/PromoCarousel/PromoCarousel";
import ProductCarousel from "../../components/ProductCarousel/ProductCarousel";
import Separator from "../../components/Separator/Separator";
import { FaArrowRight } from "react-icons/fa6";

import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();
  return (
    <>
      <div className="promotional-container">
        <Carousel />
      </div>

      <Separator
        text={
          " Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean varius. "
        }
        speed={40}
      />
      <div className="product-container">
        <div className="product-carousel-title">Explore our Best Sellers</div>
        <div className="product-carousel-desc-wrapper">
          <div className="product-carousel-description">
            Products of great quality at an affordable price.
          </div>
          <div
            className="product-carousel-explore"
            onClick={() => navigate("/products")}
          >
            <span>Explore All</span>
            <FaArrowRight className="product-carousel-arrow" />
          </div>
        </div>
        <ProductCarousel url="https://dummyjson.com/products?limit=20" />
      </div>
      <div className="product-container">
        <div className="product-carousel-title">New Additions</div>
        <div className="product-carousel-desc-wrapper">
          <div className="product-carousel-description">
            Grab them while theyre hot.
          </div>
          <div
            className="product-carousel-explore"
            onClick={() => navigate("/products")}
          >
            <span>Explore All</span>
            <FaArrowRight className="product-carousel-arrow" />
          </div>
        </div>
        <ProductCarousel url="https://dummyjson.com/products?limit=20&skip=20" />
      </div>
      <div className="product-container">
        <div className="product-carousel-title">Recently Restocked</div>
        <div className="product-carousel-desc-wrapper">
          <div className="product-carousel-description">
            Get yours before it's too late.
          </div>
          <div
            className="product-carousel-explore"
            onClick={() => navigate("/products")}
          >
            <span>Explore All</span>
            <FaArrowRight className="product-carousel-arrow" />
          </div>
        </div>
        <ProductCarousel url="https://dummyjson.com/products?limit=20&skip=40" />
      </div>

      <div className="newsletter-container">
        <div className="newsletter-card">
          <div className="newsletter-content">
            <h2 className="newsletter-title">Join Our Newsletter</h2>
            <p className="newsletter-description">
              Get updates on new products, exclusive offers, and special
              discounts.
            </p>
            <div className="newsletter-form">
              <input
                type="email"
                placeholder="Enter your email"
                className="newsletter-input"
              />
              <button className="newsletter-button">Subscribe</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
