import React from 'react'
import { BsRobot } from 'react-icons/bs'

export default function Footer() {
  return (
    <footer className="px-5 pb-6 sm:px-8">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-5 rounded-3xl border border-gray-200 bg-white px-6 py-5 shadow-sm sm:flex-row sm:px-8">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-black p-2 text-white">
            <BsRobot size={18} />
          </div>
          <div>
            <h2 className="font-semibold text-[#171717]">InterviewIQ</h2>
            <p className="text-xs text-gray-500">AI-powered interview preparation</p>
          </div>
        </div>

        <p className="text-center text-sm text-gray-500">
          © {new Date().getFullYear()} InterviewIQ. All rights reserved.
        </p>

        <div className="flex items-center gap-5 text-sm text-gray-600">
          <a href="#" className="transition hover:text-green-600">Privacy</a>
          <a href="#" className="transition hover:text-green-600">Terms</a>
          <a href="#" className="transition hover:text-green-600">Contact</a>
        </div>
      </div>
    </footer>
  )
}
