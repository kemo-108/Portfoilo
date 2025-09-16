import React from 'react'
import {FaLinkedin, FaGithub , FaDribbble} from 'react-icons/fa'

const HomeSocials = () => {
  return (
    <div className='home_socials'>
        <a href="https://linkedin.com" target="_blank"><FaLinkedin/></a>
        <a href="https://github.com" target="_blank" ><FaGithub/></a>
        <a href="https://dribbble.com" target="_blank" ><FaDribbble/></a>
    </div>
  )
}

export default HomeSocials
