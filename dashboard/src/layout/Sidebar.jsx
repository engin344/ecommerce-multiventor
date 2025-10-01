import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { getNav } from '../navigation/index';
import { BiLogOutCircle } from "react-icons/bi";
import { useDispatch, useSelector } from "react-redux";
import { logout } from '../store/Reducers/authReducer';

const Sidebar = ({ showSidebar, setShowSidebar }) => {

  const dispatch = useDispatch()
  const {role} = useSelector(state => state.auth)
  const navigate = useNavigate()

  const { pathname } = useLocation();
  const [allNav, setAllNav] = useState([]);
  
  useEffect(() => {
    const navs = getNav(role);
    setAllNav(navs);
  }, [role]);

  const logoutClassBase =
    "flex items-center gap-2 rounded-lg px-[12px] py-[9px] w-full transition-all duration-300 border border-[#f27a1a]";

  return (
    <div>
      {/* Overlay për mobile */}
      {showSidebar && (
        <div
          onClick={() => setShowSidebar(false)}
          className="fixed inset-0 bg-[#f7a73f80] z-40 lg:hidden"
        />
      )}

      <aside
        className={`
          fixed top-0 left-0 h-screen w-[260px] bg-[#f2e3d5] 
          shadow-[0_0_15px_0_rgb(34_41_47_/_5%)] z-50
          transition-transform duration-300 transform
          ${showSidebar ? 'translate-x-0' : '-translate-x-full'} 
          lg:translate-x-0`}>
            
        {/* Logo */}
            <div className="h-[80px] flex justify-center items-center border-b border-gray-300 p-4">
          <Link to="/">
            <img
              src="http://localhost:3000/Ecommerce Exise File/images/admin.png"
              alt="Logo"
              className="w-[180px] object-contain"
            />
          </Link>
        </div>




        {/* Navigation */}
        <div className="px-[16px]">
          <ul>
            {allNav.map((n, i) => {
              const isActive = pathname === n.path;

              const linkClass = `
                flex justify-start items-center gap-[12px]
                px-[12px] py-[9px] rounded-sm w-full transition-all mb-1
                ${isActive
                  ? 'bg-blue-600 shadow-indigo-500/50 text-white duration-500'
                  : 'text-[#030811] font-bold hover:pl-4 hover:bg-gray-100 duration-200'}`;

              return (
                <li key={i}>
                  <Link to={n.path} className={linkClass}>
                    <span>{n.icon}</span>
                    <span>{n.title}</span>
                  </Link>
                </li>
              );
            })}

            {/* Logout button */}
            <li>
              <button
                type="button"
                className="text-[#030811] font-bold duration-200 px-[12px] py-[9px] rounded-sm flex justify-start items-center gap-[12px] 
                hover:pl-4 transition-all w-full mb-1"
                onClick={() => dispatch(logout({navigate,role}))}
                >
                <span><BiLogOutCircle /></span>
                <span>Logout</span>
              </button>
            </li>
          </ul>
        </div>
      </aside>
    </div>
  );
};

export default Sidebar;
