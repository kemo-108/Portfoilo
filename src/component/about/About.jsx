import React from 'react'
import './about.css'
import IMage  from '../../assets/me-about.jpg'
import { FaAward } from "react-icons/fa";
import { FiUser } from "react-icons/fi";
import { VscFolderLibrary } from "react-icons/vsc";
function About() {
  return (
    <section className='about' id='about'>
      <div className="top_section">
      <h5>Get to know</h5>
      <h2>About Us</h2>
      </div>
      <div className="container about_container">
        <div className="about_me">
          <div className="about_me_image">
            <img src={IMage} alt="About Image" />
          </div>
        </div>

        <div className="about_content">
          <div className="about_cards">

          <div className="about_card">
            <FaAward className='about_icon' />
            <h5>Experience</h5>
            <small>3+ Years Working</small>
          </div>

          <div className="about_card">
            <FiUser className='about_icon' />
            <h5>Clients</h5>
            <small>10+ Clients</small>
          </div>

          <div className="about_card">
            <VscFolderLibrary className='about_icon' />
            <h5>Projects</h5>
            <small>5+ Completed</small>
          </div>

          </div>
          <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Exercitationem vero debitis accusamus
            doloribus eligendi laudantium quis ipsum eaque facere facilis eius fugit voluptas nobis ab odio
            doloremque, nulla reiciendis inventore?</p>
            <a href="#contact" className='btn btn-primary'>Let's Talk</a>
          </div>
        </div>
    </section>
  )
}
export default About
