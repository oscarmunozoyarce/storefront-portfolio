import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { useNavigate } from "react-router-dom";

export default function PromoCarousel() {
  const navigate = useNavigate();

  return (
    <Carousel
      autoPlay={true}
      interval={5000}
      swipeable={true}
      infiniteLoop={true}
      emulateTouch={true}
      showStatus={false}
      showThumbs={false}
    >
      <div className="carousel-image" onClick={() => navigate("products")}>
        <img src="src/assets/images/banner-1.png" alt="Slide 1" />
      </div>
      <div className="carousel-image" onClick={() => navigate("products")}>
        <img src="src/assets/images/banner-2.png" alt="Slide 2" />
      </div>
      <div className="carousel-image" onClick={() => navigate("products")}>
        <img src="src/assets/images/banner-3.png" alt="Slide 3" />
      </div>
      <div className="carousel-image" onClick={() => navigate("products")}>
        <img src="src/assets/images/banner-4.png" alt="Slide 4" />
      </div>
    </Carousel>
  );
}
