import '../styles/Banner.css';
import { bannerSlides } from '../data/products.js';

function Banner() {
  return (
    <section className="banner-section">
      <div
        id="fashionCarousel"
        className="carousel slide"
        data-bs-ride="carousel"
        data-bs-interval="3000"
      >
        <div className="carousel-indicators">
          {bannerSlides.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              data-bs-target="#fashionCarousel"
              data-bs-slide-to={index}
              className={index === 0 ? 'active' : ''}
              aria-current={index === 0 ? 'true' : 'false'}
              aria-label={`Slide ${index + 1}`}
            ></button>
          ))}
        </div>

        <div className="carousel-inner">
          {bannerSlides.map((slide, index) => (
            <div
              key={slide.id}
              className={`carousel-item ${index === 0 ? 'active' : ''}`}
            >
              <img
                src={slide.image}
                className="d-block w-100 banner-image"
                alt={slide.title}
              />

              <div className="carousel-caption banner-caption">
                <h1>{slide.title}</h1>
                <p>{slide.description}</p>
                <button className="shop-button">Shop Now</button>
              </div>
            </div>
          ))}
        </div>

        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#fashionCarousel"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Previous</span>
        </button>

        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#fashionCarousel"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>
    </section>
  );
}

export default Banner;