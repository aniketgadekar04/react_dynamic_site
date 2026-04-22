import React from 'react'
import { FaLongArrowAltRight } from 'react-icons/fa'

function Home() {
  return (
    <main className='hero-section main'>
      <div className="container grid grid-two-cols">
        <div className="hero-content">
          <h1 className='heading-xl'>Explore The World, One Country at a time.</h1>
          <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ut iusto quaerat beatae blanditiis ab aspernatur, mollitia aut nisi eligendi quae ea magnam hic deserunt vitae, alias ducimus maiores voluptatibus?</p>
          <button className="btn btn-darken btn-inline bg-white-box">
            Start Exploring <FaLongArrowAltRight />
          </button>
        </div>
        <div className="hero-image">
          {/* yaha ek nayi baat samaj aayi 
          / ye dalte hee ye by default public folder ko denote karta hai.
          */}
          <img src="/images/world.png" alt="World beauty" className='banner-image' />
        </div>
      </div>
    </main>
  )
}

export default Home



