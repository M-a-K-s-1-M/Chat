import Body from "./components/Body/Body";
import MessageBlock from "./components/MessageBlock/MessageBlock";
import Sidebar from "./components/Sidebar/Sidebar";
import styles from "./Chat.module.scss";
import { useEffect, useState } from "react";

export default function Chat({ socket }) {
    const [messages, setMessages] = useState([]);


    useEffect(() => {
        socket.on('response', (data) => {
            setMessages([...messages, data])
        })
    }, [socket, messages])
    return (
        <div className={styles.chat}>
            <Sidebar socket={socket} />
            <main className={styles.main}>
                <Body messages={messages} />
                <MessageBlock socket={socket} />
            </main>
        </div>
    )
}
