import './App.css'
import Countdown from './components/Countdown'
import NotificationBadge from './components/NotificationBadge'
import UserList from './components/UserList'

function App() {
  return (
    <>
      <NotificationBadge />

      <Countdown />

      <UserList />
    </>
  )
}

export default App