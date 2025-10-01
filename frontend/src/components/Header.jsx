import React, { useState } from 'react';
import { MdEmail } from "react-icons/md";
import { IoMdPhonePortrait } from "react-icons/io";
import { FaFacebookF, FaList, FaLock, FaUser } from "react-icons/fa";
import { FaTiktok, FaInstagram } from "react-icons/fa";
import { FaSquareThreads, FaHeart, FaCartShopping } from "react-icons/fa6";
import { IoMdArrowDropdown } from "react-icons/io";
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FaPhoneAlt } from "react-icons/fa";
import { IoIosArrowDown } from "react-icons/io";
import { useDispatch, useSelector } from 'react-redux';


const Header = () => {

  const navigate = useNavigate()
  const { categorys } = useSelector(state => state.home)
  const { userInfo } = useSelector(state => state.auth)
  const { card_product_count, wishlist_count } = useSelector(state => state.card)

  const { pathname } = useLocation();
  const [showShidebar, setShowShidebar] = useState(true);
  const [categoryShow, setCategoryShow] = useState(true);
  const [searchValue, setSearchValue] = useState('');
  const [category, setCategory] = useState('');

  const search = () => {
    navigate(`/products/search?category=${category}&&value=${searchValue}`)
  }

  const redirect_card_page = () => {
        if (userInfo) {
            navigate('/card')
        } else {
            navigate('/login')
        }
    }

  

  return (
    <div className='w-full bg-white'>

      {/* Top Header */}
      <div className='header-top bg-orange-500 md-lg:hidden'>
        <div className='w-[85%] lg:w-[90%] mx-auto'>
          <div className='flex w-full justify-between items-center h-[50px] text-slate-500'>
            <ul className='flex justify-start items-center gap-8 font-semibold text-white'>
              <li className='flex relative justify-center items-center gap-2 text-sm after:absolute after:h-[18px] after:w-[1px] after:bg-[#afafaf] after:-right-[16px]'>
                <MdEmail /><span>support.brendyol@gmail.com</span>
              </li>
              <li className='flex relative justify-center items-center gap-2 text-sm'>
                <IoMdPhonePortrait /><span>+389 77-827-077</span>
              </li>
            </ul>
            <div className='flex justify-center items-center gap-10'>
              <div className='flex justify-center items-center gap-4 text-white'>
                <a href="#"><FaFacebookF /></a>
                <a href="#"><FaTiktok /></a>
                <a href="#"><FaInstagram /></a>
                <a href="#"><FaSquareThreads /></a>
              </div>
              <div className='flex group cursor-pointer text-slate-800 text-sm justify-center items-center gap-1 relative after:h-[18px] after:w-[1px] after:bg-[#afafaf] after:-right-[16px] after:absolute before:absolute before:h-[18px] before:bg-[#afafaf] before:w-[1px] before:-left-[20px]'>
                <img src="http://localhost:3000/images/language.png" alt="" />
                <IoMdArrowDropdown />
                <ul className='absolute invisible transition-all top-12 rounded-sm duration-200 text-white p-2 w-[100px] flex flex-col gap-3 group-hover:visible group-hover:top-6 group-hover:bg-black z-10'>
                  <li>Albanian</li>
                  <li>Macedonian</li>
                  <li>English</li>
                </ul>
              </div>
              {
                userInfo ? (
                  <Link className='flex cursor-pointer justify-center items-center gap-2 text-sm text-white' to='/dashboard'>
                    <FaUser /><span> {userInfo.name} </span>
                  </Link>
                ) : (
                  <Link to='/login' className='flex cursor-pointer justify-center items-center gap-2 text-sm text-white'>
                    <FaLock /><span>Login</span>
                  </Link>
                )
              }
            </div>
          </div>
        </div>
      </div>

      {/* Mid Header */}
      <div className='w-white'>
        <div className='w-[85%] lg:w-[90%] mx-auto'>
          <div className='h-[80px] md-lg:h-[100px] flex justify-between items-center flex-wrap'>
            <div className='md-lg:w-full w-3/12 md-lg:pt-4'>
              <div className='flex justify-between items-center'>
                <Link to='/'>
                  <img src="http://localhost:3000/images/logo.png" alt="logo" className='h-[100px] -mt-4 mb-4 w-auto object-contain drop-shadow-lg' />
                </Link>
                <div onClick={() => setShowShidebar(false)} className='justify-center items-center w-[30px] h-[30px] bg-white text-slate-600 border border-slate-600 rounded-sm cursor-pointer lg:hidden md-lg:flex xl:hidden hidden'>
                  <FaList />
                </div>
              </div>
            </div>

            <div className='md:lg:w-full w-9/12'>
              <div className='flex justify-between md-lg:justify-center items-center flex-wrap pl-8'>
                <ul className='flex justify-start items-start gap-8 text-sm font-bold uppercase md-lg:hidden -mt-4 mb-4'>
                  {['/', '/shop', '/blog', '/about', '/contact'].map((path, i) => (
                    <li key={i}>
                      <Link to={path} className={`p-2 block ${pathname === path ? 'text-orange-500' : 'text-slate-600'}`}>
                        {['Home', 'Shop', 'Blog', 'About Us', 'Contact Us'][i]}
                      </Link>
                    </li>
                  ))}
                </ul>

                <div className='flex md-lg:hidden justify-center items-center gap-5'>
                    <div className='flex justify-center gap-5'>
                        <div className='relative flex justify-center items-center cursor-pointer w-[35px] h-[35px] rounded-full bg-[#e2e2e2]'>
                            <span className='text-xl text-green-500'><FaHeart /></span>
                            {
                              wishlist_count !== 0 && <div className='w-[20px] h-[20px] absolute bg-red-500 rounded-full text-white flex justify-center items-center -top-[3px] -right-[5px] '>
                                
                                {wishlist_count}

                                </div>
                            }

                                
                        </div>

                        <div onClick={redirect_card_page} className='relative flex justify-center items-center cursor-pointer w-[35px] h-[35px] rounded-full bg-[#e2e2e2]'>
                            <span className='text-xl text-green-500'><FaCartShopping  /></span>
            
                {
                    card_product_count !== 0 && <div className='w-[20px] h-[20px] absolute bg-red-500 rounded-full text-white flex justify-center items-center -top-[3px] -right-[5px] '>
                        {
                            card_product_count
                        }
                     </div> 
                } 
                               
                        </div> 
                    </div> 
                </div> 
                
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sidebar Mobile */}
      <div className='hidden md-lg:block'>
        <div onClick={() => setShowShidebar(true)} className={`fixed duration-200 transition-all ${showShidebar ? 'invisible' : 'visible'} w-screen h-screen bg-[rgba(0,0,0,0.5)] top-0 left-0 z-20`}></div>
        <div className={`w-[300px] z-[9999] transition-all duration-200 fixed ${showShidebar ? '-left-[300px]' : 'left-0 top-0'} overflow-y-auto bg-white h-screen py-6 px-8`}>
          <div className='flex flex-col gap-6'>
            <Link to='/'><img src="http://localhost:3000/images/logo.png" alt="logo" className='h-[100px] mt-[-10px] w-auto object-contain' /></Link>
            <div className='flex items-center gap-10'>
              <div className='flex group cursor-pointer text-slate-800 text-sm gap-1 relative after:h-[18px] after:w-[1px] after:bg-[#afafaf] after:-right-[16px] after:absolute '>
                <img src="http://localhost:3000/images/language.png" alt="" />
                <IoMdArrowDropdown />
                <ul className='absolute invisible transition-all top-12 rounded-sm duration-200 text-white p-2 w-[100px] flex flex-col gap-3 group-hover:visible group-hover:top-6 group-hover:bg-black z-10'>
                  <li>Albanian</li>
                  <li>English</li>
                </ul>
              </div>
              {userInfo ? (
                <Link className='flex items-center gap-2 text-sm text-black' to='/dashboard'>
                  <FaUser /><span> {userInfo.name} </span>
                </Link>
              ) : (
                <Link className='flex items-center gap-2 text-sm text-black' to='/login'>
                  <FaLock /><span>Login</span>
                </Link>
              )}
            </div>
            <ul className='flex flex-col gap-2 font-bold uppercase text-sm'>
              {['/', '/shop', '/blog', '/about', '/contact'].map((path, i) => (
                <li key={i}>
                  <Link to={path} className={`py-2 block ${pathname === path ? 'text-orange-500' : 'text-slate-600'}`}>
                    {['Home', 'Shop', 'Blog', 'About Us', 'Contact Us'][i]}
                  </Link>
                </li>
              ))}
            </ul>
            <div className='flex gap-4 text-black'>
              <a href="#"><FaFacebookF /></a>
              <a href="#"><FaTiktok /></a>
              <a href="#"><FaInstagram /></a>
              <a href="#"><FaSquareThreads /></a>
            </div>
            <div className='w-full flex gap-3 items-center'>
              <div className='w-[48px] h-[48px] rounded-full bg-[#f5f5f5] flex justify-center items-center'>
                <FaPhoneAlt />
              </div>
              <div className='flex flex-col gap-1'>
                <h2 className='text-sm font-medium text-slate-700'>+389 77-827-077</h2>
                <span className='text-xs'>Support 24/7</span>
              </div>
            </div>
            <ul className='flex flex-col gap-3 text-[#1c1c1c]'>
              <li className='flex gap-2 text-sm'>
                <MdEmail /><span>support.brendyol@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Kategori + Search */}
      <div className='w-[85%] lg:w-[90%] mx-auto'>
        <div className='flex w-full flex-wrap md-lg:gap-8'>
          <div className='w-3/12 md-lg:w-full'>
            <div className='bg-white relative'>
              <div onClick={() => setCategoryShow(!categoryShow)} className='h-[50px] bg-orange-500 text-white flex justify-center md-lg:justify-between md-lg:px-6 items-center gap-3 font-bold text-md cursor-pointer'>
                <div className='flex items-center gap-3'><FaList /><span>All Categorys</span></div>
                <IoIosArrowDown className='pt-1' />
              </div>
              <div className={`${categoryShow ? 'h-0' : 'h-[400px]'} transition-all md-lg:relative duration-500 absolute z-[99999] bg-[#f8dba9] w-full border-x overflow-hidden`}>
                <ul className='py-2 text-slate-600 font-medium h-full overflow-y-auto pr-2'>
                  {categorys.map((c, i) => (
                  <li key={i} className='flex justify-start items-center gap-2 px-[24px] py-[6px]'>
                    <img src={c.image} className='w-[30px] h-[30px] rounded-full overflow-hidden' alt="" />
                    <Link to={`/products?category=${c.name}`} className='text-sm block'>{c.name}</Link>
                  </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <div className='w-9/12 pl-8 md-lg:pl-0 md-lg:w-full'>
            <div className='flex flex-wrap justify-between items-center md-lg:gap-6'>
              <div className='w-8/12 md-lg:w-full'>
                <div className='flex border h-[50px] items-center relative gap-6'>
                  <div className='relative after:absolute after:h-[25px] after:w-[1px] after:bg-[#afafaf] after:-right-[15px] md:hidden'>
                    <select onChange={(e) => setCategory(e.target.value)} className='w-[150px] text-slate-600 font-semibold bg-transparent px-2 h-full outline-0 border-none'>
                      <option value="">Select Category</option>
                      {categorys.map((c, i) => <option key={i} value={c.name}>{c.name}</option>)}
                    </select>
                  </div>
                  <input className='w-full bg-transparent text-slate-500 outline-0 px-3 h-full' onChange={(e) => setSearchValue(e.target.value)} type="text" placeholder='What do you need' />
                  <button onClick={search} className='bg-orange-500 right-0 absolute px-8 h-full font-semibold uppercase text-white'>Search</button>
                </div>
              </div>
              <div className='w-4/12 block md-lg:hidden pl-2'>
                <div className='w-full flex justify-end gap-3 items-center'>
                  <div className='w-[48px] h-[48px] rounded-full flex bg-[#f5f5f5] justify-center items-center'>
                    <FaPhoneAlt />
                  </div>
                  <div className='flex flex-col gap-1'>
                    <h2 className='text-md font-medium text-slate-700'>+389 77-827-077</h2>
                    <span className='text-sm'>Support 24/7</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Header;
