import info from "/images/info.png";

const Infor = () => {
  return (
    <section className="info" id="info">
      <div className="container">
        <div className="info-box">
          <div className="info-left">
            <h2 className="info-left-title title">PORSCHE 911 GT3 R5</h2>

            <p className="info-left-text text">
              The Porsche 911 GT3 R is a specialized race car designed for
              participation in various racing series, including GT championships
              and other international competitions.
            </p>

            <p className="info-left-text">
              It represents an enhanced version of the legendary Porsche 911,
              with a reinforced structure, improved aerodynamic characteristics,
              and a powerful engine to ensure maximum performance on the track.
            </p>

            <a href="#gallery" className="intro-link">
              VIEW GALLERY
            </a>
          </div>

          <div className="info-right">
            <img src={info} alt="Porsche 911 GT3 R" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Infor;