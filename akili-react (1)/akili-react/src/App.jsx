import { useState } from 'react'
import './App.css'
import Navbar   from './components/Navbar'
import Hero     from './components/Hero'
import Audience from './components/Audience'
import Problems from './components/Problems'
import Docs     from './components/Docs'
import Service  from './components/Service'
import Tarifs   from './components/Tarifs'
import Cta      from './components/Cta'
import Footer   from './components/Footer'
import Login    from './components/Login'
import Register from './components/Register'

export default function App() {
  const [page, setPage] = useState('landing')

  if (page === 'login') {
    return <Login onBack={() => setPage('landing')} onRegister={() => setPage('register')} />
  }

  if (page === 'register') {
    return <Register onBack={() => setPage('landing')} onLogin={() => setPage('login')} />
  }

  return (
    <>
      <Navbar onStartClick={() => setPage('login')} />
      <main>
        <Hero onStartClick={() => setPage('login')} />
        <Audience />
        <Problems />
        <Docs />
        <Service />
        <Tarifs onStartClick={() => setPage('login')} />
        <Cta onStartClick={() => setPage('login')} />
      </main>
      <Footer />
    </>
  )
}
