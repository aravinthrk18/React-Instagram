import React from 'react'
import Sidebar from './Sidebar'
import Feed from './Feed'
import Suggestions from './Suggestions'

function App() {
  return (
    <div className="app-layout">

    
      <Sidebar />

      
      <div className="main-content d-flex">
        <div className="feed-section">
          <Feed />
        </div>

        <div className="suggest-section">
          <Suggestions />
        </div>
      </div>

    </div>
  )
}

export default App
