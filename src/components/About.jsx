import profile from "../assets/images/my-profile.jpg";

const About = () => {
  return (
    <section id="about" className="py-5 bg-secondary-custom">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <img
              src={profile}
              alt="about"
              className="hero-img"
            />
          </div>

          <div className="col-lg-6">
            <h2>
              About
              <span className="text-primary-custom"> Me</span>
            </h2>

            <h4>Full Stack Developer</h4>

            <p>
              I am skilled web designer with over 1 year of
              experience.
            </p>

            <a
              href="#contact"
              className="btn btn-primary-custom"
            >
              Hire Me
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;