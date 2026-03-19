import {Link} from 'react-router-dom'
import './index.css'

const Header = () => (
  <div className="Headcontainer">
    <div className="logo">
      <img
        src="https://assets.ccbp.in/frontend/react-js/wave-logo-img.png"
        alt="wave"
        className="image"
      />
      <h1 className="head">Wave</h1>
    </div>

    <div className="click">
      <Link to="/" className="header">
        {' '}
        Home{' '}
      </Link>
      <Link to="/about" className="header">
        About
      </Link>
      <Link to="/contact" className="header">
        Contact
      </Link>
    </div>
  </div>
)

export default Header
