import React from "react";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import { flex } from "@mui/system";
const About = () => {
  return (
    <section style={{padding:"30px"}}>
      <h1 style={{ color: "#ff4d17ff", marginBottom:"25px" }}>Who We Are 😎</h1>
      <h5>
        Hey there! Welcome to <strong style={{ color: "#ff4d17ff"}}>TrendyMart</strong> the place where style
        meets tech!</h5>

        <h5> We’re here to bring you the coolest jewellery, the freshest
        fashion, and the latest gadgets — all in one place.
      </h5>

      <h5>
         <strong style={{ color: "#ff4d17ff"}}>Our vibe?</strong> Simple. <br /> We mix elegance with fun and give you products that
        make you look and feel amazing  whether you're upgrading your style,
        your setup, or just treating yourself <br /> (you deserve it 😉).
      </h5>

      <h5>
        At <strong style={{ color: "#ff4d17ff"}}>TrendyMart</strong>, shopping isn’t boring — it’s an adventure! Scroll, click,
        and find something that screams *you* 🔥
      </h5>

      <h5>Stay trendy. Stay original.</h5>

      <h5 style={{ color: "#ff4d17ff" }}>#TrendyMart — where trends begin.</h5>
    </section>
  );
};

export default About;
