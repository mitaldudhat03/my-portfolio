const Services = () => {
  return (
    <section id="services" className="py-5 bg-dark-custom">
      <div className="container">
        <div className="text-center mb-5">
          <h2>
            My <span className="text-primary-custom">Services</span>
          </h2>
        </div>

        <div className="row g-4">
          <div className="col-lg-4">
            <div className="card card-custom h-100 text-white">
              <div className="card-body">
                <i className="fas fa-palette fa-3x text-primary-custom mb-3"></i>
                <h3>UI/UX Design</h3>
                <p>
                  Creating beautiful and intuitive user interfaces.
                </p>
              </div>
            </div>
          </div>

          <div className="col-lg-4">
            <div className="card card-custom h-100 text-white">
              <div className="card-body">
                <i className="fas fa-code fa-3x text-primary-custom mb-3"></i>
                <h3>Web Development</h3>
                <p>
                  Building responsive websites using modern technologies.
                </p>
              </div>
            </div>
          </div>

          <div className="col-lg-4">
            <div className="card card-custom h-100 text-white">
              <div className="card-body">
                <i className="fas fa-mobile-alt fa-3x text-primary-custom mb-3"></i>
                <h3>App Development</h3>
                <p>
                  Developing mobile-first applications.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;