const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message Sent Successfully!");
  };

  return (
    <section id="contact" className="py-5 bg-secondary-custom">
      <div className="container">
        <div className="text-center mb-5">
          <h2>
            Contact <span className="text-primary-custom">Me</span>
          </h2>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <input
              type="text"
              placeholder="Your Name"
              className="form-control form-control-custom"
            />
          </div>

          <div className="mb-3">
            <input
              type="email"
              placeholder="Your Email"
              className="form-control form-control-custom"
            />
          </div>

          <div className="mb-3">
            <textarea
              rows="5"
              placeholder="Your Message"
              className="form-control form-control-custom"
            ></textarea>
          </div>

          <button
            type="submit"
            className="btn btn-primary-custom"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;