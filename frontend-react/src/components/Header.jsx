import {useContext} from 'react'
import Button from './Button'
import { Link, useNavigate } from 'react-router-dom'
import { AuthContext } from '../AuthProvider'

const Header = () => {
  const {isLoggedIn, setIsLoggedIn} = useContext(AuthContext)
  const navigate = useNavigate();

  const handleLogout = () =>{
    localStorage.removeItem('accessToken')
    localStorage.removeItem('refreshToken')
    setIsLoggedIn(false)
    console.log('Logged out');
    navigate('/login')
  }
  return (
    <>
        <nav className='navbar container pt-3 pb-3 align-items-start '>
 <Link className="navbar-brand fw-bold " to="/">
          <span className="fs-3 px-3 py-1 bg-light text-success rounded shadow-sm">
            StockIQ
          </span>
        </Link>
            <div>
              {isLoggedIn ? (
                <>
                <Button text='Dashboard' class="btn-success" url="/dashboard" />
                &nbsp;
                <button className='btn btn-danger' onClick={handleLogout}>Logout</button>
                </>
              ) : (
                <>
                <Button text='Login' class="btn-outline-success" url="/login" />
                &nbsp;
                <Button text='Register' class="btn-success" url="/register" />
                </>
              )}
                
            </div>
        </nav>
    </>
  )
}

export default Header