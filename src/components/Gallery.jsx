import gallery1 from "/images/gallery1.png";
import gallery2 from "/images/gallery2.png";
import gallery3 from "/images/gallery3.png";

const Gallery = () => {
  const images = [gallery1, gallery2, gallery3];

  return (
    <section className="gallery" id="gallery">
      <div className="container">
        <h2 className="gallery-title title">GALLERY</h2>

        <div className="gallery-box">
          {images.map((image, index) => (
            <img
              src={image}
              alt={`Porsche gallery ${index + 1}`}
              className="gallery-box-img"
              key={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;