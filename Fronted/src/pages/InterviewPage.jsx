import React, { useState } from 'react'
import Step1Setup from '../components/Step1Setup.jsx'
import Step2Interview from '../components/Step2Interview.jsx'
import Step3Report from '../components/Step3Report.jsx'

export default function InterviewPage() {
  const [step , setstep] = useState(1)
  const [interviewData,setinterviewData] = useState(null)
  return (
    <div>
      {step===1 &&(
        <Step1Setup/>
      )}
      {step===2 &&(
        <Step2Interview/>
      )}
      {step===3 &&(
        <Step3Report/>
      )}
    </div>
  )
}
