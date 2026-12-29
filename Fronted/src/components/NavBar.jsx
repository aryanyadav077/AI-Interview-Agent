import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { motion } from "framer-motion"
import { BsRobot, BsCoin } from 'react-icons/bs'
import {HiOutlineLogout} from 'react-icons/hi'
import {FaUserAstronaut} from 'react-icons/fa'
import { IoTimeOutline } from 'react-icons/io5'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { serverUrl } from '../App'
import { setUserData } from '../redux/userSlice'
import AuthModel from './AuthModel'
export default function NavBar() {
    const {userData} = useSelector((state)=>state.user)
    const [showCreditPopup,setshowCreditPopup] = useState(false)
    const [showUserPopup,setshowUserPopup] = useState(false)
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const [showAuth , setshowAuth] = useState(false)
    const handleLogout = async()=>{
        try {
            await axios.get(serverUrl+"/api/auth/logout",
                {withCredentials:true}
            )
            dispatch(setUserData(null))
            setshowCreditPopup(false)
            setshowUserPopup(false)
            navigate("/")
        } catch (error) {
            console.log(error)
        }
    }
  return (
     <div className='bg-[#f3f3f3] flex justify-center px-5 pt-6 sm:px-8'>
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className='relative flex w-full max-w-[960px] items-center justify-between rounded-[22px] border border-gray-200 bg-white px-6 py-3.5 shadow-[0_2px_12px_rgba(0,0,0,0.03)] sm:px-7'
      >
          
        <div className='flex items-center gap-3 cursor-pointer'>
            <div className='bg-black text-white p-2 rounded-lg'>
                <BsRobot size={18}/>

            </div>
            <h1 className='font-semibold hidden md:block text-lg'>InrerviewIQ</h1>
        </div>
        <div className='relative'>
  <button onClick={()=>{
    if(!userData){
      setshowAuth(true)
      return;
    }
  setshowCreditPopup(!showCreditPopup)}} 
  className='flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-full text-md hover:bg-gray-200 transition'>
    <BsCoin size={20} />
    {userData?.credits || 0}
  </button>
  {showCreditPopup && (
  <div className='absolute right-0 mt-3 w-64 bg-white shadow-xl border border-gray-200 rounded p-5 z-50'>
    <p className='text-sm text-gray-600 mb-4'>
      Need more credits to continue interviews?
    </p>

    <button className='ml-auto block rounded-lg bg-black px-4 py-2 text-sm text-white'>
      Buy more credits
    </button>
  </div>
)}
</div>

<div className='relative'>
  <button onClick={()=>{
    if(!userData){
      setshowAuth(true)
      return;
    }
    setshowUserPopup(!showUserPopup)}}
   className='w-9 h-9 bg-black text-white rounded-full flex items-center justify-center font-semibold'>
    {userData?.name ? userData.name.slice(0, 1).toUpperCase() : <FaUserAstronaut/>}
  </button>
  {showUserPopup && (
  <div className='absolute right-0 mt-3 w-64 rounded-xl border border-gray-200 bg-white p-4 shadow-xl z-50'>
    <p className='mb-1 font-semibold text-gray-900'>
      {userData?.name || 'Your account'}
    </p>
    <p className='mb-4 truncate text-sm text-gray-500'>
      {userData?.email || ''}
    </p>
    <div className='flex flex-col gap-2'>
      <button type='button' className='w-full rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-300'>
        My profile
      </button>
      <button onClick={()=>navigate("/history")}
       type='button' className='flex w-full items-center justify-center gap-2 rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-300'>
        <IoTimeOutline size={17} />
        Interview history
      </button>
      <button onClick={handleLogout}
      type='button' className='flex w-full items-center justify-center gap-2 rounded-lg bg-black px-4 py-2 text-sm font-medium text-white transition hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-400'>
        <HiOutlineLogout size={17} />
        Log out
    </button>
    </div>
  </div>
)}
</div>
      </motion.div>

      {showAuth && <AuthModel onClose={()=>setshowAuth(false)}/>}
    </div>
  )
}
