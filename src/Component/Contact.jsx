import React from 'react'
import { FaInstagram } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";

const Contact = () => {
  return (
    <>
      <div className="container contact"  id='Contact'>
        <h2>CONTACT US</h2>
        <div className="contact-icon"
          data-aos="zoom-in-up"
          data-aos-duration="1000">
          <div className="items-icon"><FaInstagram /></div>
          <div className="items-icon"><FaFacebook /></div>
          <div className="items-icon"><FaLinkedinIn /></div>
          <div className="items-icon"><FaGithub /></div>
          <div className="items-icon"><MdOutlineEmail /></div>
        </div>
    </div>
    </>
  )
}

export default Contact
