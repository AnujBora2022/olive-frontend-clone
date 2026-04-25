import { useState } from 'react'
import './App.css'
import OliveLogo from './components/oliveLogo'
import AvatarGroup from './components/AvatarGroup'
import PhoneMockup from './components/PhoneMockup';
import Navbar from './components/Navbar';

function App() {
  

  return (
    <>
      <div className='outer-div'>

      
        <div className='inner-div'>
          
          <Navbar/>

          <div className="hero-section">
            <div className='avatar-group'>
              <AvatarGroup/>
            </div>
            <h1 className='hero-h1'>
              <span>The Safest Way to</span><span>Shop for Groceries</span> 
            </h1>
            <div className='sub-text'>
              <p >
                Use the Olive Food Scanner App to Instantly Eliminate Harmful Ingredients from Your Family's Diet and Get Expert-Backed Food Insights
              </p>
            </div>
            
          </div>
          
          <div className='inner-div-bottom-section'>
            <div>
              <button className='download-button'>
                Download for iOS
              </button>
            </div>
            <div>
              <PhoneMockup />
            </div>
          </div>
          


        </div>
      </div>
    </>
  )
}

export default App
