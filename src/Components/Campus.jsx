import '../CSS/Campus.css';

export default function Campus() {
  const seeMoreFunc = () => {
    alert('See More!');
  };

  return (
    <div className="campus container">
      <div className="gallery">
        <img
          src="https://res.cloudinary.com/dh7satpqr/image/upload/v1754563136/gallery-1_bofxd1.png"
          alt="gallery1"
        />
        <img
          src="https://res.cloudinary.com/dh7satpqr/image/upload/v1754563135/gallery-2_zlmzrt.png"
          alt="gallery2"
        />
        <img
          src="https://res.cloudinary.com/dh7satpqr/image/upload/v1754563134/gallery-3_ztoasl.png"
          alt="gallery3"
        />
        <img
          src="https://res.cloudinary.com/dh7satpqr/image/upload/v1754563135/gallery-4_gtzek0.png"
          alt="gallery4"
        />
      </div>
      <button className="button dark-button" onClick={seeMoreFunc}>
        See More{' '}
        <img
          src="https://res.cloudinary.com/dh7satpqr/image/upload/v1754563134/white-arrow_kaxgd1.png"
          alt="see-more"
        />
      </button>
    </div>
  );
}
