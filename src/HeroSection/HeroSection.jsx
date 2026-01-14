import React from 'react'
import Header from '../Header/Header'
import "./HeroSection.css"
import Selection from './Selection'

const HeroSection = () => {
  return (
    <div className='HeroSectionContainer'>
        <Header/>
        <Selection/>
    </div>
  )
}

export default HeroSection