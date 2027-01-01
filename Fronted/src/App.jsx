import React, { useEffect } from 'react'
import { Link, Routes, Route } from 'react-router-dom'

import axios from 'axios'
import { useDispatch } from 'react-redux'

import Home from './pages/Home.jsx'
import Auth from './pages/Auth.jsx'
import InterviewPage from './pages/InterviewPage.jsx'
import { setUserData } from './redux/userSlice.js'

export const serverUrl = "http://localhost:8000"

function App() {
  const dispatch = useDispatch()
  useEffect(() => {
    const getUser = async () => {
      try {
        const result = await axios.get(
          `${serverUrl}/api/user/current-user`,
          { withCredentials: true }
        )
        console.log(result.data)
        dispatch(setUserData(result.data))
      } catch (error) {
        // A 401 is expected when there is no saved login cookie yet.
        if (error.response?.status !== 401) {
          console.error('Unable to load the current user:', error)
        }
        dispatch(setUserData(null))
      }
    }

    getUser()
  }, [dispatch])

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/auth" element={<Auth />} />
      <Route path="/interview" element={<InterviewPage/>} />
   
    </Routes>
  )
}

export default App