import { Component } from "react";
import axios from "axios";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import ProductCard2 from "../ProductCard2/ProductCard2";
import { type Product } from "../../types/Product";
import "./ProductCarousel.css";
import { Link } from "react-router-dom";

type ProductsResponse = {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
};

type Props = {
  url: string;
};

type State = {
  products: Product[];
};

class ProductCarousel extends Component<Props, State> {
  state: State = {
    products: [],
  };

  componentDidMount() {
    axios
      .get<ProductsResponse>(this.props.url)
      .then((response) => {
        this.setState({ products: response.data.products });
      })
      .catch((error) => {
        console.log(error);
      });
  }

  render() {
    const grouped = [];
    const products = this.state.products.slice(0, 20);

    for (let i = 0; i < products.length; i += 5) {
      grouped.push(products.slice(i, i + 5));
    }

    const slides = grouped.slice(0, 4);

    return (
      <Carousel
        swipeable={false}
        infiniteLoop={true}
        showStatus={false}
        showThumbs={false}
        showArrows={true}
        showIndicators={false}
      >
        {slides.map((group, index) => (
          <div key={index} className="product-carousel-wrapper">
            {group.map((product) => (
              <Link
                key={product.id}
                to={`/products/${product.id}`}
                className="carousel-link"
              >
                <ProductCard2 product={product} hover={false} />
              </Link>
            ))}
          </div>
        ))}
      </Carousel>
    );
  }
}

export default ProductCarousel;
