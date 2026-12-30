import { useEffect, useState } from 'react'
import Navbar from './Navbar'
import { getPageData } from '../services/authService'
import dashboardBg from '../assets/clouds.jpeg'

function InfoPage({ title, endpoint }) {
  const [message, setMessage] = useState('Loading...')

  useEffect(() => {
    getPageData(endpoint)
      .then((data) => setMessage(data.message))
      .catch((error) => setMessage(error.message))
  }, [endpoint])

  return (
    <div className="dashboard-page" style={{ backgroundImage: `url(${dashboardBg})` }}>
      <div className="dashboard-card">
        <Navbar />
        <h1 className="dashboard-title">{title}</h1>
        <p className="dashboard-text">{message}</p>
      </div>
    </div>
  )
}

export default InfoPage