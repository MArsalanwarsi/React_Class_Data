import React from "react";
import { Link } from "react-router-dom";

const About = () => {
  return (
    <div>
      About
      <Link to="form">
        <button className="bg-amber-400 px-3 py-2 rounded-2xl">Form</button>
      </Link>
    </div>
  );
};

export default About;
