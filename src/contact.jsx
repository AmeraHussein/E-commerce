import React from "react";
import { MDBIcon, MDBBtn,  MDBContainer,
 } from "mdb-react-ui-kit";

const Contact = () => {
  return (
    <section style={{ padding: "30px" }}>
      <h1 style={{ color: "#ff4d17ff", marginBottom: "10px" }}>
        Let’s Talk! 💬
      </h1>

      <h4>
        Got a question, idea, or just wanna say hi? <br />
        We’d love to hear from you! Reach out and our friendly team will get
        back to you ASAP 🚀
      </h4>

      <h2 className="pt-5 pb-2 mb-2" style={{ color: "#ff4d17ff" }}>
        Get in Touch
      </h2>

      <div>
        {/* telephone */}
        <div style={{ fontSize: "20px" }}>
          <label htmlFor="" className="pr-3 ">
            Tel:
          </label>
          <a href="tel:+201281768517" style={{ color: "#ff4d17ff" }}>
            +201281768517
          </a>
        </div>

        {/* email */}
        <div style={{ fontSize: "20px" }}>
          <label htmlFor="" className="pr-3 ">
            Email:
          </label>
          <a
            href="mailto:amerahussein98@gmail.com"
            style={{ color: "#ff4d17ff" }}
          >
            amerahussein98@gmail.com
          </a>
        </div>

        {/* Github */}
        <div style={{ fontSize: "20px" }}>
          <label htmlFor="" className="pr-3 ">
            Github:
          </label>
          <a
            href="https://github.com/AmeraHussein"
            style={{ color: "#ff4d17ff" }}
          >
            https://github.com/AmeraHussein
          </a>
        </div>

        {/* Linked In */}
        <div style={{ fontSize: "20px" }}>
          <label htmlFor="" className="pr-3 ">
            Linked In :
          </label>
          <a
            href="https://www.linkedin.com/in/amera-hussein-7a0574385/"
            style={{ color: "#ff4d17ff" }}
          >
            https://www.linkedin.com/in/amera-hussein-7a0574385/
          </a>
        </div>
      </div>
      
    </section>
  );
};

export default Contact;
