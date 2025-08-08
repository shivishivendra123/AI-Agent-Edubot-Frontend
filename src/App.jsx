import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './components/header'
import ChatView from './components/chatview'
import { Routes, Route } from 'react-router-dom'
import ChatViewStudent from './components/chatview_student'
import MCQTest from './components/mcq_test'
import MCQEvaluation from './components/mcq_evaluation'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Routes>
        <Route path="/" element={<Header />} >
          <Route path="/chat" element={<ChatView />} />
          <Route path="/chat_student" element={<ChatViewStudent />} />
          <Route path="/test/:id" element={<MCQTest />} />
          <Route path="/evaluation_report/:id" element={<MCQEvaluation />} />
        </Route>
      </Routes>
    </>
  )
}

export default App
