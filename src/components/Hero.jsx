import profile from "../assets/images/my-profile.jpg";

const Hero = () => {
  return (
    <section id="home" className="hero-section bg-dark-custom">
      <div className="container">
        <div className="row align-items-center g-5">
          <div className="col-lg-6">
            <span className="badge badge-custom mb-3">
              Welcome
            </span>

            <h3>Hello, It's Me</h3>

            <h1 className="display-3 fw-bold">
              Dudhat Mital
            </h1>

            <h3>
              And I'm a
              <span className="text-primary-custom ms-2">
                Frontend Developer
              </span>
            </h3>

            <p className="lead">
              I'm a web Designer with extensive experience for over 1 year.
            </p>

            <div className="d-flex gap-3 mb-4">
              <a href="#" className="btn btn-social">
                <i className="fab fa-facebook-f"></i>
              </a>

              <a href="#" className="btn btn-social">
                <i className="fab fa-instagram"></i>
              </a>

              <a href="#" className="btn btn-social">
                <i className="fab fa-whatsapp"></i>
              </a>

              <a href="#" className="btn btn-social">
                <i className="fab fa-linkedin-in"></i>
              </a>
            </div>

            <a href="#about" className="btn btn-primary-custom">
              More About Me
            </a>
          </div>

          <div className="col-lg-6 text-center">
            <img
              src={profile}
              alt="profile"
              className="hero-img"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;