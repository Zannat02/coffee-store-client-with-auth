import React, { use } from 'react';
import { Link, NavLink } from 'react-router';
import { AuthContext } from '../context/AuthContext';
import navBg from '../assets/more/nav_bg.jpg';
import logo from '../assets/more/logo1.png';

const Header = () => {
    const { user, logOut } = use(AuthContext);

    const handleLogOut = () => {
        logOut()
            .then(() => console.log('Logged out successfully'))
            .catch(err => console.log(err));
    }

    const navLinkClass = ({ isActive }) =>
        isActive
            ? "border-b-2 border-white pb-1"
            : "";

    const navLinks = <>
        <li><NavLink to="/" className={navLinkClass} end>Home</NavLink></li>
        <li><NavLink to="/about" className={navLinkClass}>About</NavLink></li>
        <li><NavLink to="/contact" className={navLinkClass}>Contact</NavLink></li>
        {user && <li><NavLink to="/addCoffee" className={navLinkClass}>Add Coffee</NavLink></li>}
        {user && <li><NavLink to="/users" className={navLinkClass}>Users</NavLink></li>}
    </>

    return (
        <div
            className="navbar bg-cover bg-center bg-no-repeat px-3 sm:px-6 md:px-10 shadow-md"
            style={{ backgroundImage: `url(${navBg})` }}
        >
            {/* left: mobile dropdown + logo */}
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden text-white">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />
                        </svg>
                    </div>
                    <ul tabIndex={0} className="menu menu-sm dropdown-content bg-[#4B2E2B] text-white rounded-box z-10 mt-3 w-52 p-2 shadow font-rancho text-lg">
                        {navLinks}
                    </ul>
                </div>
                <Link to="/" className="flex items-center gap-2">
                    <img src={logo} alt="Espresso Emporium logo" className="w-9 h-9 sm:w-10 sm:h-10 md:w-12 md:h-12" />
                    <span className="font-rancho text-2xl md:text-3xl text-white whitespace-nowrap hidden lg:inline">
                        Espresso Emporium
                    </span>
                </Link>
            </div>

           
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1 font-rancho text-lg gap-3 text-white">
                    {navLinks}
                </ul>
            </div>

            
            <div className="navbar-end gap-2 sm:gap-3">
                {
                    user ? (
                        <>
                            <button
                                onClick={handleLogOut}
                                className="btn btn-xs sm:btn-sm bg-white text-[#4B2E2B] border-none hover:bg-[#F5F4F1] font-rancho"
                            >
                                Logout
                            </button>
                            <div className="avatar">
                                <div className="w-9 sm:w-10 rounded-full ring ring-white ring-offset-base-100 ring-offset-2">
                                    <img src={user.photoURL} alt={user.displayName || 'profile'} referrerPolicy="no-referrer" />
                                </div>
                            </div>
                        </>
                    ) : (
                        <>
                            <Link to="/signin" className="btn btn-xs sm:btn-sm bg-transparent text-white border-white hover:bg-white hover:text-[#4B2E2B] font-rancho">
                                Sign In
                            </Link>
                            <Link to="/signup" className="btn btn-xs sm:btn-sm bg-white text-[#4B2E2B] border-none hover:bg-[#F5F4F1] font-rancho">
                                Sign Up
                            </Link>
                        </>
                    )
                }
            </div>
        </div>
    );
};

export default Header;