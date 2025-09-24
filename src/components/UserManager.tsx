import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import type { User } from "../utils/types"
export default function UserManager() {
    const [user, setUser] = useState<User>({
        id: Math.floor(Math.random() * 99999),
        name: "",
    })
    const data = useSelector((state: any) => {
        console.log(state);
        return state.user.users;
    })
    
    return (
        <div>
            <h1>Đây là user manager</h1>
            <input
                type="text"
                onChange={(e:React.ChangeEvent<HTMLInputElement>) => setUser({ ...user, name: e.target.value })}
            />
            <button>Thêm user</button>
            {data.map((item: User, index: number) => {
                return <li key={item.id}>{item.name}</li>
            })}
        </div>
    )
}
