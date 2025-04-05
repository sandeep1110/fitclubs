import React from 'react'
import './Hero.css'
import Header from '../Header/Header'
import hero_image from"../../assets/hero_image.png";
import hero_image_back from"../../assets/hero_image_back.png";
import Heart from"../../assets/heart.png";
import Calories from "../../assets/calories.png";
import {motion} from 'framer-motion'
import NumberCounter from 'number-counter'
const Hero = () => {

  const transition = {type : 'spring', duration :3}
  return (
    <div className='hero'>
      <div className="blur hero-blur"></div>
        <div className='left-h'> 
          < Header/>

          {/*add start */}
          <div className="the-best-ad">
            <motion.div 
            initial= {{left:'253px'}}
            whileInView={{left:'10px'}}
            transition={transition}

            ></motion.div>



        
          <span>the best fitness club in the town</span>
          </div>

        {/* ad over*/ }

        {/* hero heading*/ }
        <div className="hero-text">
          <div>
            <span className='stroke-text'>shape </span>
            <span>your</span>
             </div>
             <div><span> Ideal body</span></div>
             <div><span>in here we will help you to shape and gain your ideal bodyand lives your life fulliest</span></div>
        </div>
        {/* figures */}

        <div className="figures">
          <div>
            <span>
              <NumberCounter end={140} start={100} delay='4' preFix='+' /> 
            </span>
            <span>expert coaches</span>
            </div>
          <div>
            <span>
            <NumberCounter end={940} start={600} delay='4' preFix='+' /> 
            </span>
            <span>member joined</span>
            </div>
          <div>
            <span>
            <NumberCounter end={50} start={30} delay='4' preFix='+' /> 
            </span>
            <span>fitness programed</span>
            </div>
        </div>
        {/*hero button*/}

        <div className="hero-button">
          <button className="btn">Get started</button>
            <button className="btn">Learn MOre</button>
        </div>
         </div>
        
        <div className='right-h'> 
          <button className="btn">Join now</button>
           
           
           <motion.div
           initial= {{right:'-1rem'}}
           whileInView={{right:'4rem'}}
           transition={transition}
           className="heart-rate">
            <img src={Heart} alt="" />
            <span>heart rate</span>
              <span>116 bpm</span>
              </motion.div>

           {/*images  */}
           <img
            src={hero_image} alt="" className='hero-image' />
           <motion.img
           
           initial= {{right:'11rem'}}
           whileInView={{right:'20rem'}}
           transition={transition}
            src={hero_image_back} alt="" className='hero-image-back' />
{/* calories*/}

            <motion.div 
            initial= {{right:'37rem'}}
            whileInView={{right:'28rem'}}
            transition={transition}
            className="calories">
              <img src={Calories} alt="" />
              <div>
              <span>caloreis burn</span><span>220 kcl</span>
              </div>
            </motion.div>

        </div>
    </div>
  )
}

export default Hero