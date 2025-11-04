import React from "react";

const Navbar = () => {
  return (
    <>
      <div className="container nav_bar"
         data-aos="fade-down"
        data-aos-duration="1000"
      
      >
        <div className="left  nav_item   " style={{
          fontSize:'25px'
        }} >Portflio</div>
        <div className="right">
          <a href="#Home" className="nav_item">Home</a>
          <a href="#Exprience" className="nav_item">Exprience</a>
          <a href="#Skill" className="nav_item">Skill</a>
          <a href="#Prooject" className="nav_item">Project</a>
          <a href="#Contact" className="nav_item">Contact</a>
        </div>
      </div>
    </>
  );
};

export default Navbar;
