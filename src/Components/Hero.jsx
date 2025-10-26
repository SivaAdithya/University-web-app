import '../CSS/Hero.css';

export default function Hero() {
  return (
    <div className="hero container">
      <div className="hero-content">
        <h1>Education For Everyone!</h1>
        <p>
          BrightFuture University, an extention of Edusity is a dynamic
          institution committed to academic excellence, innovation, and holistic
          development. With world-class faculty, cutting-edge facilities, and
          diverse programs, it empowers students to lead and succeed globally.
          The vibrant campus fosters creativity, research, and community
          engagement, preparing graduates for impactful careers and lifelong
          learning.
        </p>
        <button className="button">
          Explore more
          <img
            src="https://res.cloudinary.com/dh7satpqr/image/upload/v1754563133/dark-arrow_nvartd.png"
            alt="right-arrow"
          />
        </button>
      </div>
    </div>
  );
}
