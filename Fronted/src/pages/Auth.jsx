import React from 'react'
import { BsRobot } from "react-icons/bs";
import { motion } from "framer-motion";
import { FcGoogle } from "react-icons/fc";
import { signInWithPopup } from 'firebase/auth';
import { auth,provider } from '../utils/firebase';
import { serverUrl } from '../App';
import axios from "axios";
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { setUserData } from '../redux/userSlice.js';
function Auth({isModel = false}) {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const handleGoogleAuth = async()=>{
      try{
        const response = await signInWithPopup(auth,provider)
        let User = response.user
        let name = User.displayName
        let email = User.email
        const result = await axios.post(
          `${serverUrl}/api/auth/google`,
          { name, email },
          { withCredentials: true }
        )
        dispatch(setUserData(result.data))
        navigate('/')
      }catch(error){
        console.error('Google sign-in failed:', error.response?.data || error.message)
      }
  }


  return (
    <div className={isModel
      ? 'relative w-full flex items-center justify-center px-4 py-10'
      : 'relative w-full min-h-screen overflow-hidden bg-slate-100 flex items-center justify-center px-6 py-20'}>
      {!isModel && (
        <>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(16,185,129,0.18),_transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(59,130,246,0.16),_transparent_38%)]" />
          <div className="absolute -left-24 top-20 h-72 w-72 rounded-full bg-emerald-200/50 blur-3xl" />
          <div className="absolute -right-20 bottom-10 h-80 w-80 rounded-full bg-blue-200/50 blur-3xl" />
        </>
      )}
      <motion.div 
      initial={{opacity:0 , y:-40}}
      animate={{opacity:1 , y:0}}
      transition={{duration:1.05}}
      className={isModel
        ? 'relative z-10 w-full p-6 md:p-8 rounded-3xl bg-white'
        : 'relative z-10 w-full max-w-md p-8 rounded-3xl bg-white/90 backdrop-blur-xl shadow-2xl border border-white'}>
        <div className='flex items-center justify-center gap-3 mb-6'>
          <div className='bg-black text-white p-2 rounded-lg'>
            <BsRobot size={18}/>
          </div>
          <h2 className='text-3xl font-bold'>InterViewIQ.AI</h2>
        </div>
        <h1 className='text-3xl md:text-3xl font-bold text-center mb-4'>
          Continue with
          <span className='bg-green-100 text-green-600 px-3 py-1 rounded-full
          inline-flex items-center gap-2'>
              AI smart interview
          </span>
        </h1>
        <p className='text-gray-500 text-center text-sm md:text-base leading-relaxed mb-8 '>
          Sign in to start AI powered mock interviews, 
        track your progress, and unlock detailed performance insights.
        </p>
        <motion.button
        onClick={handleGoogleAuth}
        whileHover={{opacity:0.9 , scale:1.03}}
        whileTap={{opacity:1,scale:0.9}}
        className="w-full flex items-center justify-center 
        gap-3 py-3 bg-black text-white rounded-full shadow-md">

        <FcGoogle size={20}/>
        Continue with google
        </motion.button>
      </motion.div>
    </div>
  )
}

export default Auth