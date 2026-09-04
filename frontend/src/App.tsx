import { useEffect, useState } from 'react'
import Greeting from './components/greeting/Greeting'
import Home from './components/home/Home'

function App() {
  const [showHome, setShowHome] = useState(
    window.location.hash === '#home'
  )

  useEffect(() => {
    // Prevent browser from restoring old scroll position
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }

    const handlePopState = () => {
      const isHome = window.location.hash === '#home'

      setShowHome(isHome)

      // Always go to top when changing page state
      requestAnimationFrame(() => {
        window.scrollTo({
          top: 0,
          left: 0,
          behavior: 'auto',
        })
      })
    }

    window.addEventListener('popstate', handlePopState)

    return () => {
      window.removeEventListener('popstate', handlePopState)
    }
  }, [])

  const enterPortfolio = () => {
    // Create browser history entry for Home
    window.history.pushState(
      { page: 'home' },
      '',
      '#home'
    )

    setShowHome(true)

    // Home always starts from top
    requestAnimationFrame(() => {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: 'auto',
      })
    })
  }

  return (
    <>
      {showHome ? (
        <Home />
      ) : (
        <Greeting onExplore={enterPortfolio} />
      )}
    </>
  )
}

export default App