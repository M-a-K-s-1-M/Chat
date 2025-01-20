import s from './Sidebar.module.scss';
import { useEffect, useState } from 'react';

export default function Sidebar({ socket }) {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        socket.on('responseNewUser', (data) => {
            setUsers(data);
        })
    }, [socket, users])

    return (
        <div className={s.sidebar}>
            <h3 className={s.title}>Users</h3>
            <ul className={s.users_list}>
                {users && users.map(user => {
                    return (
                        <>
                            <li key={user.id} className={s.item}>{user.user}</li>
                        </>
                    )
                })}
            </ul>
        </div>
    )
}
