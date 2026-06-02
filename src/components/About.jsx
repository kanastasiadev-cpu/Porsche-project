import about from "/images/about.jpg";

const About = () => {
  return (
    <section className="about" id="about">
      <div className="container">
        <h2 className="about-title title">ABOUT US</h2>

        <p className="about-text">
          Porsche is a German automotive company founded in 1931 by Ferdinand
          Porsche.
          <br />
          <br />
          Today, Porsche is one of the most renowned manufacturers of premium
          vehicles, specializing in sports cars, SUVs, and sedans.
          <br />
          <br />
          The company&apos;s most iconic model is the Porsche 911, introduced in
          1964. This car quickly became a true icon of the automotive world.
        </p>

        <img src={about} alt="Porsche car" className="about-img" />
      </div>
    </section>
  );
};

export default About;