import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import { motion } from 'framer-motion'
import { HiSparkles } from 'react-icons/hi'
import { BsRobot, BsMic } from 'react-icons/bs'
import { IoTimeOutline } from 'react-icons/io5'
import { useNavigate } from 'react-router-dom'
import NavBar from '../components/NavBar.jsx'
import AuthModel from '../components/AuthModel.jsx'
import Footer from '../components/Footer.jsx'

export default function Home() {
  const { userData } = useSelector((state) => state.user)
  const [showAuth, setShowAuth] = useState(false)
  const navigate = useNavigate()

  const steps = [
    {
      icon: BsRobot,
      step: 'STEP 1',
      title: 'Role & Experience Selection',
      description: 'AI adjusts difficulty based on selected job role.',
    },
    {
      icon: BsMic,
      step: 'STEP 2',
      title: 'Smart Voice Interview',
      description: 'Dynamic, follow-up questions based on your answers.',
    },
    {
      icon: IoTimeOutline,
      step: 'STEP 3',
      title: 'Timer Based Simulation',
      description: 'Real interview pressure with time tracking.',
    },
  ]

  const openProtectedPage = (path) => {
    if (!userData) {
      setShowAuth(true)
      return
    }
    navigate(path)
  }

  return (
    <div className="min-h-screen bg-[#f3f3f3] text-[#171717]">
      <NavBar />

      <main className="mx-auto flex max-w-6xl flex-col items-center px-5 pb-16 pt-20 text-center sm:px-8 sm:pt-24">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="mb-7 flex items-center gap-2 text-[13px] font-medium text-[#777777]"
        >
          <HiSparkles className="text-[#22a06b]" size={15} />
          AI Powered Smart Interview Platform
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="max-w-3xl text-[40px] font-bold leading-[1.18] tracking-[-0.035em] text-[#1c1c1c] sm:text-[50px]"
        >
          Practice Interviews with
          <span className="mt-1 block text-[#22a06b]">AI Intelligence</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="mt-6 max-w-xl text-[15px] leading-7 text-[#777777] sm:text-[16px]"
        >
          Role-based mock interviews with smart follow-ups, adaptive difficulty and real-time
          performance evaluation.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.4 }}
          className="mt-8 flex items-center gap-3"
        >
          <motion.button
            type="button"
            onClick={() => openProtectedPage('/interview')}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="rounded-full bg-[#1d1d1d] px-7 py-3.5 text-[13px] font-medium text-white shadow-[0_7px_18px_rgba(0,0,0,0.12)] transition hover:bg-black focus:outline-none focus:ring-2 focus:ring-[#1d1d1d] focus:ring-offset-2"
          >
            Start Interview
          </motion.button>

          <motion.button
            type="button"
            onClick={() => openProtectedPage('/history')}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="rounded-full border border-[#deded9] bg-white px-7 py-3.5 text-[13px] font-medium text-[#333333] shadow-[0_3px_10px_rgba(0,0,0,0.04)] transition hover:bg-[#fafafa] focus:outline-none focus:ring-2 focus:ring-[#d5d5d0] focus:ring-offset-2"
          >
            View History
          </motion.button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.28, duration: 0.55 }}
          className="mt-20 grid w-full max-w-190 gap-5 sm:grid-cols-3"
        >
          {steps.map((item, index) => {
            const Icon = item.icon

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ rotate: 0, scale: 1.02 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`relative bg-white rounded-[18px] border-2 border-[#e5e7eb] px-5 pb-7 pt-12 shadow-[0_18px_30px_rgba(0,0,0,0.08)] transition-colors duration-300 hover:border-green-500 ${
                  index === 0
                    ? 'rotate-[-4deg] md:-mt-1'
                    : index === 1
                      ? 'md:-mt-6'
                      : 'rotate-[4deg] md:-mt-1'
                }`}
              >
                <div className="absolute -top-8 left-1/2 flex h-16 w-16 -translate-x-1/2 items-center justify-center rounded-2xl border-2 border-green-500 bg-white text-green-600 shadow-sm">
                  <Icon size={20} />
                </div>

                <div className="pt-1 text-center">
                  <div className="mb-2 text-[10px] font-semibold tracking-[0.08em] text-green-600">
                    {item.step}
                  </div>
                  <h3 className="text-[13px] font-bold text-[#252525]">{item.title}</h3>
                  <p className="mt-2 text-[11px] leading-[1.8] text-[#999999]">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        <div className="mb-32 pt-3">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-16 text-center text-xl font-semibold md:text-3xl"
          >
            Advanced AI{" "}
            <span className="text-green-600">Interview Capabilities</span>
          </motion.h2>
        </div>
      </main>

      <Footer />

      {showAuth && <AuthModel onClose={() => setShowAuth(false)} />}
    </div>
  )
}
