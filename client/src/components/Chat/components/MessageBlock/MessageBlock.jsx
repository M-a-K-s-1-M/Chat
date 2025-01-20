import { useState } from 'react';
import s from './MessageBlock.module.scss';


export default function MessageBlock({ socket }) {
    const [message, setMessage] = useState('');

    const handleSubmit = (evt) => {
        evt.preventDefault();

        if (message && localStorage.getItem('user')) {
            socket.emit('message', {
                text: message,
                name: localStorage.getItem('user'),
                id: `${socket.id}-${Math.random()}`,
                socketId: socket.id,
            })
        }
        setMessage('');
    }

    return (
        <div className={s.message_block}>
            <form onSubmit={handleSubmit}>
                <input type="text" className={s.message} value={message} onChange={evt => setMessage(evt.target.value)} required />
                <button className={s.btn_submit}>Отправить</button>
            </form>
        </div>
    )
}
