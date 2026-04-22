import React from 'react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer py-4 mt-5 bg-light border-top border-success">
      <div className="container text-center">
        <p className="text-muted mb-1">
          © {currentYear} <span className="fw-bold text-success">StockIQ</span> · Crafted by Dev Champions
        </p>
        <small className="text-secondary">
          Empowering smarter trading decisions
        </small>
      </div>
    </footer>
  )
}

export default Footer
