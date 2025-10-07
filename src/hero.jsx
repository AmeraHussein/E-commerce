import {React, useState } from "react";
import {
  MDBBtn,
} from "mdb-react-ui-kit";

const Hero = () => {

  return (
    <header>

      <div
        className="p-2 text-center bg-image"
        style={{
          backgroundImage:
            "url('/images/d.jpg')",
          height: "500px",
        }}
      >
        <div className="mask" style={{ backgroundColor: "rgba(0, 0, 0, 0.6)" }}>
          <div className="d-flex justify-content-start  align-items-center h-100 p-3">
            <div className="text-white">
              <h1 className="mb-3">Everything You Need — All in One Store </h1>
              <h4 className="mb-4">Shop smart, shop fast, shop with style.</h4>
              <MDBBtn tag="a" outline size="lg" style={{border:"#ee3b12ff solid ", color:"#fff"}}>
                Sign Now
              </MDBBtn>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Hero;
