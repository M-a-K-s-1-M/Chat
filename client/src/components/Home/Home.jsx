import { useState } from "react";
import { useNavigate } from "react-router-dom";


export default function Home({ socket }) {
    const navigate = useNavigate();
    const [user, setUser] = useState('');

    const handleSubmit = (evt) => {
        evt.preventDefault();

        localStorage.setItem('user', user);
        socket.emit('newUser', {
            user,
            id: socket.id,
            socketId: socket.id,
        })
        navigate('/chat');
    }


    return (
        <form onSubmit={handleSubmit}>
            <h2>Вход в чат</h2>
            <label htmlFor="user"></label>
            <input type="text" id="user" name="user" value={user} onChange={evt => setUser(evt.target.value)} required />
            <button className="btn-submit">Войти</button>
        </form>
    )
}
