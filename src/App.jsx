import { useState } from 'react'
import { useIsAuthenticated } from '@azure/msal-react'
import Login from './components/Login'
import Header from './components/Header'
import About from './components/About'
import Stats from './components/Stats'
import Discography from './components/Discography'
import Quote from './components/Quote'
import Footer from './components/Footer'
import './App.css'

export default function App() {
  const [manuallyLoggedIn, setManuallyLoggedIn] = useState(false)
  const msalAuthenticated = useIsAuthenticated()

  if (!manuallyLoggedIn && !msalAuthenticated) {
    return <Login onLogin={() => setManuallyLoggedIn(true)} />
  }

  return (
    <>
      <Header />
      <main className="container">
        <About />
        <Stats />
        <Discography />
        <Quote />
      </main>
      <Footer />
    </>
  )
}
