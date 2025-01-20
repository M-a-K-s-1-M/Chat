import { Route, Routes } from 'react-router-dom';
import socketIO from 'socket.io-client';
import Home from './components/Home/Home';
import Chat from './components/Chat/Chat';
const socket = socketIO.connect('http://localhost:5000')

function App() {

  return (
    <Routes>
      <Route path='/' element={<Home socket={socket} />}></Route>
      <Route path='/chat' element={<Chat socket={socket} />}></Route>

    </Routes>
  )
}

export default App
