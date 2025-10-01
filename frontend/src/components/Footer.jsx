import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebookF, } from "react-icons/fa";
import { FaTiktok, FaInstagram } from "react-icons/fa";
import { FaSquareThreads } from "react-icons/fa6";


const Footer = () => {
    return (
        <footer className='bg-[#f4e7bb]'>
            <div className='w-[85%] flex flex-wrap mx-auto border-b py-16 md-lg:pb-10 sm:pb-6'>
                <div className='w-3/12 lg:w-4/12 sm:w-full'>
                    <div className='flex flex-col gap-3 items-start'>
                        <img 
                            className='w-[190px] h-auto object-contain mt-[-18px]' 
                            src="http://localhost:3000/images/logo.png" 
                            alt="Brendyol Logo" 
                        />
                        <ul className='flex flex-col gap-2 text-slate-700'>
                            <li>Address: Kumanovo</li>
                            <li>Phone: +389 77 827 077</li>
                            <li>Email: support.brendyol@gmail.com</li>
                        </ul>
                    </div>
                </div>
                <div className='w-5/12 lg:w-8/12 sm:w-full'>
                    <div className='flex justify-center sm:items-start sm:mt-6 w-full'>
                        <div>
                            <h2 className='font-bold text-lg mb-2'>UseFull Links</h2>
                            <div className='flex justify-between gap-[80px] lg:gap-[40px]'>
                                <ul className='flex flex-col gap-2 text-slate-700 text-sm font-semibold'>
                                    <li>
                                        <Link>About Us</Link>
                                    </li>
                                    <li>
                                        <Link>About Our Shop</Link>
                                    </li>
                                    <li>
                                        <Link>Delivery Information</Link>
                                    </li>
                                    <li>
                                        <Link>Privacy Policy</Link>
                                    </li>
                                    <li>
                                        <Link>Blogs</Link>
                                    </li>
                                </ul>

                                <ul className='flex flex-col gap-2 text-slate-700 text-sm font-semibold'>
                                    <li>
                                        <Link>Our Serrvice</Link>
                                    </li>
                                    <li>
                                        <Link>Copmany Profile</Link>
                                    </li>
                                    <li>
                                        <Link>Delivery Information</Link>
                                    </li>
                                    <li>
                                        <Link>Privacy Policy</Link>
                                    </li>
                                    <li>
                                        <Link>Blogs</Link>
                                    </li>
                                </ul>
                            </div>  
                        </div>
                    </div>
                </div>
                <div className='w-4/12 lg:w-full lg:mt-6'>
                    <div className='w-full flex flex-col justify-start gap-5'>
                        <h2 className='font-bold text-lg mb-2'>Join Our Shop</h2>
                        <span>Get email updates about tour latest and shop specials offers</span>
                        <div className='h-[50px] w-full bg-white border relative'>
                            <input className='h-full bg-transparent w-full px-3 outline-0' type="text" placeholder='Enter Your Email' />
                            <button className='h-full absolute right-0 bg-[#f0bf6a] text-white uppercase px-4 font-bold text-sm'>Subscribe</button>
                        </div>
                        <ul className='flex justify-start items-center gap-3'>
                            <li>
                                <a className='w-[38px] h-[38px] hover:bg-[#3974e1] hover:text-white flex justify-center items-center bg-white rounded-full' href="#"><FaFacebookF /></a>
                            </li>
                            <li>
                                <a className='w-[38px] h-[38px] hover:bg-[#000000] hover:text-white flex justify-center items-center bg-white rounded-full' href="#"><FaTiktok /></a>
                            </li>
                            <li>
                                <a className='w-[38px] h-[38px] hover:bg-[#f9795c] hover:text-white flex justify-center items-center bg-white rounded-full' href="#"><FaInstagram /></a>
                            </li>
                            <li>
                                <a className='w-[38px] h-[38px] hover:bg-[#000000] hover:text-white flex justify-center items-center bg-white rounded-full' href="#"><FaSquareThreads /></a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
            <div className='w-[90%] flex flex-wrap justify-center items-center text-slate-700 mx-auto py-5 text-center'>
                <span>Copyright @ 2025 All Righrs Reserved</span>
            </div>
        </footer>
    );
};

export default Footer;
