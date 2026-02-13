import { Link, useNavigate } from 'react-router-dom'
import logo from '../../assets/Logo.svg'
import Button from '../common/Button'
import { User, Menu, X } from 'lucide-react'
import { useState, useRef, useEffect } from 'react'
import { useAuthContext } from '../../context/AuthContext'
import Search from './Search'
import { FiHeart } from "react-icons/fi";
import { BsCart2 } from "react-icons/bs";
import CartDropdown from '../cart/CartDropdown'
import { useCartContext } from '../../context/CartContext'
import { useGetCartItemsQuery } from '../../redux/services/cartApi'
import ProfileDropdown from './ProfileDropdown'
const Header = () => {
  const { userId } = useAuthContext();
  const { showDropdown, setShowDropdown } = useCartContext();
  const { data: cartItems } = useGetCartItemsQuery(undefined,{skip:!userId});

  const navigate = useNavigate();
  const [openMenu, setOpenMenu] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const cartItemCount = cartItems?.reduce((total, item) => total + item.quantity, 0) || 0;


  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setOpenMenu(false);
      }
    };

    if (openMenu) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [openMenu]);

  return (
    <>
      <header className='sticky top-0 z-50 bg-white border-b border-gray-200 w-full'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='flex justify-between items-center py-4'>

            <Link to={'/'} className='flex-shrink-0'>
              <img src={logo} alt="Logo" className='h-8 w-auto' />
            </Link>

            <div className='hidden md:flex flex-1 mx-8'>
              <Search />
            </div>

            <div className='flex items-center gap-4'>
              <div className='hidden lg:flex'>
                <div className="flex gap-5 items-center">
                  <Link className='cursor-pointer' to={'/wishlist'}><FiHeart size={24} /></Link>
                  <button className='cursor-pointer relative' onClick={() => setShowDropdown(true)}><BsCart2 size={24} />
                    <span className='absolute -top-2 -right-4 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center'>{cartItemCount}</span></button>
                </div>
              </div>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className='md:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors'
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? (
                  <X size={24} className='text-gray-700' />
                ) : (
                  <Menu size={24} className='text-gray-700' />
                )}
              </button>

              {!userId ? (
                <div className='hidden sm:flex gap-2 ms-2'>
                  <Button
                    onClick={() => navigate('/auth/login')}
                    variant="primary"
                    className='text-sm'
                  >
                    Login
                  </Button>
                  <Button
                    onClick={() => navigate('/auth/register')}
                    variant="secondary"
                    className='text-sm'
                  >
                    Register
                  </Button>
                </div>
              ) : (
                <div className='relative' ref={menuRef}>
                  <button
                    onClick={() => setOpenMenu(!openMenu)}
                    className='p-2 cursor-pointer'
                    aria-label="User menu"
                  >
                    <User size={24} className='text-gray-700' />
                  </button>
                  {openMenu && (
                    <ProfileDropdown setOpenMenu={setOpenMenu} />
                  )}
                </div>
              )}
            </div>
          </div>

          <div className='md:hidden pb-4'>
            <Search />
          </div>

          {mobileMenuOpen && (
            <div className='md:hidden border-t border-gray-200 py-4 space-y-3 animate-in fade-in slide-in-from-top-2 duration-200'>
              <div className="flex gap-5 items-center px-4">
                <Link className='cursor-pointer' to={'/wishlist'}><FiHeart size={24} /></Link>
                <button className='cursor-pointer relative' onClick={() => setShowDropdown(true)}><BsCart2 size={24} />
                  <span className='absolute -top-2 -right-4 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center'>{cartItemCount}</span>
                </button>
              </div>

              {!userId && (
                <div className='flex gap-2 px-4'>
                  <Button
                    onClick={() => {
                      navigate('/auth/login');
                      setMobileMenuOpen(false);
                    }}
                    variant="primary"
                    className='w-full text-sm'
                  >
                    Login
                  </Button>
                  <Button
                    onClick={() => {
                      navigate('/auth/register');
                      setMobileMenuOpen(false);
                    }}
                    variant="secondary"
                    className='w-full text-sm'
                  >
                    Register
                  </Button>
                </div>
              )}
            </div>
          )}
        </div>
      </header>
      {showDropdown && (
        <CartDropdown />
      )}
    </>

  )
}

export default Header