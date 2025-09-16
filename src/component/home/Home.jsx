import React from 'react'
import './home.css'
import ME from '../../assets/me.png'
import CV from '../../assets/Kareem_Mostafa_CV.pdf'
import HomeSocials from './HomeSocials'
const Home = () => {
  return (
    <div className='home'>
      <div className="container home_container">
        <h4>hello i,m</h4>
        <h1>Kemo Sasa</h1>
        <h4 className='text-light'>FrontEnd Developer</h4>
        <div className="btns">
          <a href={CV} className='btn' download>Download CV</a>
          <a href="#" className='btn btn-primary'>Let's Talk</a>
        </div>
        <div className="me">
          <img src={ME} alt="Kemo Sasa" />
        </div>

        <HomeSocials className='home_socials'/>
        <a href="#about" className='scroll_down'>Scroll Down</a>
      </div>
    </div>
  )
}

export default Home
