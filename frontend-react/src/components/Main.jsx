import React from 'react'
import Header from './Header'
import Footer from './Footer'
import Button from './Button'

const Main = () => {
  return (
    <>
    
    <div className="container">
        <div className='p-5 text-center bg-light-dark rounded'>
            <h1 className='text-dark'>Stock Prediction App</h1>
            <p className="lead text-dark"> Stay ahead of the curve with the Stock Prediction App. It translates complex market data into easy‑to‑understand forecasts, focusing on trusted indicators like the 100‑day and 200‑day moving averages to help you invest with clarity. </p>
            <Button text="Explore Now" class="btn-success" url="/dashboard" />
        </div>
    </div>
    
    
    </>
  )
}

export default Main