import project1 from "../assets/images/app-1-portfolio.png";
import project2 from "../assets/images/app-2-product.jpg";
import project3 from "../assets/images/app-3-netflix.jpg";

const Portfolio = () => {
  return (
    <section id="portfolio" className="py-5 bg-dark-custom">
      <div className="container py-5">
        <div className="text-center mb-5">
          <span className="badge bg-info text-dark mb-3">
            My Work
          </span>

          <h2 className="display-4 fw-bold">
            Latest <span className="text-primary-custom">Projects</span>
          </h2>
        </div>

        <div className="row g-4">

          {/* Project 1 */}
          <div className="col-lg-4 col-md-6">
            <div className="card border-0 portfolio-card">
              <img
                src={project1}
                alt="Portfolio Project"
                className="card-img"
              />

              <div className="portfolio-overlay">
                <h5 className="text-white fw-bold">
                  Frontend Portfolio
                </h5>

                <p className="text-white">
                  Modern and responsive personal portfolio website.
                </p>

                <div className="d-flex gap-2">
                  <a
                    href="https://github.com/ankita2008/21_day_portfolio"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-dark btn-sm"
                  >
                    <i className="fab fa-github me-1"></i>
                    GitHub
                  </a>

                  <a
                    href="https://21-day-portfolio.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-sm"
                  >
                    <i className="fas fa-globe me-1"></i>
                    Live Demo
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Project 2 */}
          <div className="col-lg-4 col-md-6">
            <div className="card border-0 portfolio-card">
              <img
                src={project2}
                alt="E-Commerce Project"
                className="card-img"
              />

              <div className="portfolio-overlay">
                <h5 className="text-white fw-bold">
                  E-Commerce Product Page
                </h5>

                <p className="text-white">
                  Modern shopping experience design.
                </p>

                <div className="d-flex gap-2">
                  <a
                    href="https://github.com/ankita2008/15_day_product_page"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-dark btn-sm"
                  >
                    <i className="fab fa-github me-1"></i>
                    GitHub
                  </a>

                  <a
                    href="https://15-day-product-page.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-sm"
                  >
                    <i className="fas fa-globe me-1"></i>
                    Live Demo
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Project 3 */}
          <div className="col-lg-4 col-md-6">
            <div className="card border-0 portfolio-card">
              <img
                src={project3}
                alt="Netflix Clone"
                className="card-img"
              />

              <div className="portfolio-overlay">
                <h5 className="text-white fw-bold">
                  Netflix Clone
                </h5>

                <p className="text-white">
                  Streaming platform inspired UI.
                </p>

                <div className="d-flex gap-2">
                  <a
                    href="https://github.com/ankita2008/20_day_netflix_clone"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-dark btn-sm"
                  >
                    <i className="fab fa-github me-1"></i>
                    GitHub
                  </a>

                  <a
                    href="https://netflix-website-beryl.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-sm"
                  >
                    <i className="fas fa-globe me-1"></i>
                    Live Demo
                  </a>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Portfolio;