import styles from './Body.module.scss';
import { useNavigate } from 'react-router-dom'

export default function Body({ messages }) {
    const navigate = useNavigate()

    const handleExit = () => {
        localStorage.removeItem('user');

        navigate('/')
    }
    return (
        <div className={styles.message_block_container}>
            <header className={styles.header}>
                <button className={styles.btn_exit} onClick={handleExit}>Покинуть чат</button>
            </header>

            <div className={styles.chat_container}>

                {messages.map(message => {
                    return (
                        <>
                            {message.name === localStorage.getItem('user') ?
                                <div key={message.id} className={styles.message_wrapper_sender}>
                                    <div className={styles.message_sender}>
                                        <p className={styles.username}>Вы</p>
                                        <div className={styles.message_container}>
                                            <p className={styles.description}>{message.text}</p>
                                        </div>
                                    </div>
                                </div>
                                :
                                <div key={message.id} className={styles.message_wrapper_recipient}>
                                    <div className={styles.message_recipient}>
                                        <p className={styles.username}>{message.name}</p>
                                        <div className={styles.message_container}>
                                            <p className={styles.description}>{message.text}</p>
                                        </div>
                                    </div>
                                </div>}
                        </>
                    )
                })}
            </div>
        </div>
    )
}
