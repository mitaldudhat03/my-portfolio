const Skills = () => {
  return (
    <section id="skills" className="py-5 bg-secondary-custom">
      <div className="container">
        <div className="text-center mb-5">
          <h2>
            My <span className="text-primary-custom">Skills</span>
          </h2>
        </div>

        <div className="mb-4">
          <h5>HTML - 90%</h5>
          <div className="progress progress-custom">
            <div
              className="progress-bar progress-bar-custom"
              style={{ width: "90%" }}
            >
              90%
            </div>
          </div>
        </div>

        <div className="mb-4">
          <h5>CSS - 85%</h5>
          <div className="progress progress-custom">
            <div
              className="progress-bar progress-bar-custom"
              style={{ width: "85%" }}
            >
              85%
            </div>
          </div>
        </div>

        <div className="mb-4">
          <h5>JavaScript - 75%</h5>
          <div className="progress progress-custom">
            <div
              className="progress-bar progress-bar-custom"
              style={{ width: "75%" }}
            >
              75%
            </div>
          </div>
        </div>

        <div className="mb-4">
          <h5>React - 70%</h5>
          <div
            className="progress progress-custom"
          >
            <div
              className="progress-bar progress-bar-custom"
              style={{ width: "70%" }}
            >
              70%
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;