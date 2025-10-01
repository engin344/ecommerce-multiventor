import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaGoogle } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { useDispatch, useSelector } from 'react-redux';
import { PropagateLoader } from 'react-spinners';
import { overrideStyle } from '../../utils/utils';
import {seller_register, messageClear} from '../../store/Reducers/authReducer';
import toast from 'react-hot-toast';

const Register = () => {

    const naviagte =useNavigate()

    const dispatch = useDispatch()

    const {loader, successMessage, errorMessage} = useSelector(state => state.auth)


    const [state, setState] = useState({
        name: "",
        email: "",
        password: ""
    })

    const inputHandle = (e) => {
        setState({
            ...state,
            [e.target.name] : e.target.value

        })
    }

    const submit = (e) => {
        e.preventDefault()
        dispatch(seller_register(state))
    }

    useEffect (() => {

         if (successMessage) {
      toast.success(successMessage, {
        duration: 4000,
        position: 'top-right',
        icon: '✅',
        style: {
          background: '#d1f7c4',
          color: '#027a00'
        }
      });
      dispatch(messageClear())
      naviagte('/')
    }

        if (errorMessage) {
      toast.error(errorMessage, {
        duration: 4000,
        position: 'top-right',
        icon: '❌',
        style: {
          background: '#ffdddd',
          color: '#ff0000'
        }
      });
      dispatch(messageClear());
    }
    },[successMessage, errorMessage])
    


    return (
        <div className='min-w-screen min-h-screen bg-[#ffffff] flex justify-center items-center'>
            <div className='w-[350px] text-[#ffffff] p-2'>
                <div className='bg-[#f4bf89] p-4 rounded-md'>
                    <h2 className='text-x1 mb-3 font-bold'>Welcome to <span className='text-orange-500'>brendyol</span></h2>
                    <p className='text-sm mb-3 font-medium'>Plese register your account</p>

                    <form onSubmit={submit}>
                        <div className='flex flex-col w-full gap-1 mb-3'>
                            <label htmlFor="name">Name</label>
                                <input onChange={inputHandle} value={state.name} 
                                className='px-3 py-2 outline-none border border-slate-400 
                                bg-transparent rounnded-md' 
                                type="text" name='name' placeholder='Name' id='name' required />
                        </div>

                        <div className='flex flex-col w-full gap-1 mb-3'>
                            <label htmlFor="name">Email</label>
                                <input onChange={inputHandle} value={state.email}
                                className='px-3 py-2 outline-none border border-slate-400 
                                bg-transparent rounnded-md' 
                                type="email" name='email' placeholder='Email' id='email' required />
                        </div>

                        <div className='flex flex-col w-full gap-1 mb-3'>
                            <label htmlFor="name">Password</label>
                                <input onChange={inputHandle} value={state.password} 
                                className='px-3 py-2 outline-none border border-slate-400 
                                bg-transparent rounnded-md' 
                                type="password" name='password' placeholder='Password' id='password' required />
                        </div>

                        <div className='flex items-center w-full gap-3 mb-3'>
                            <input className='w-4 h-4 text-blue-600 overflow-hidden bg-gray-200 rounded 
                            border-gray-300 focus:ring-blue-500 ' 
                            type="checkbox" name='checkbox' id='checkbox' />
                            <label htmlFor="checkbox">I agree to privacy policy & treams</label>
                        </div>

                        <button disabled={ loader ? true : false}
                        className='bg-slate-800 w-full hover:shadow-blue-300/10 hover:shadow-lg text-white rounded-md px-7 py-2 mb-3'>
                        {
                            loader ? <PropagateLoader color='#f4bf89' cssOverride={overrideStyle} /> : 'Sign Up'
                        }
                        </button>

                        <div className='flex items-center mb-3 gap-3 justify-center'>
                            <p>Already Have an account ? <Link className='font-bold' 
                            to='/login'>Sign In</Link></p>
                        </div>

                        <div className="flex items-center justify-center w-full my-4 gap-4">
                                <div className="w-[45%] h-px bg-stone-700"></div>
                                <span className="pb-1">Or</span>
                                <div className="w-[45%] h-px bg-stone-700"></div>
                        </div>

                        <div className='flex justify-center items-center gap-3'>
                            <div className='w-[135px] h-[35px] flex rounded-md bg-orange-700 shadow-lg 
                            hover:shadow-orange-700/50 justify-center cursor-pointer items-center overflow-hidden'>
                                <span><FaGoogle /></span>
                            </div>

                            <div className='w-[135px] h-[35px] flex rounded-md bg-blue-700 shadow-lg 
                            hover:shadow-blue-700/50 justify-center cursor-pointer items-center overflow-hidden'>
                                <span><FaFacebook /></span>
                            </div>

                        </div>

                    </form>

                </div>
            </div>
        </div>
    );
};

export default Register;