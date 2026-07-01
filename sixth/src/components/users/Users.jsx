import React, { useEffect, useState } from 'react'
import User from '../user/User'
import './users.css'

const Users = () => {
	const [user, setUser] = useState([])

	useEffect(() => {
		fetch('https://jsonplaceholder.typicode.com/users')
			.then((res) => res.json())
			.then((data) => setUser(data))
	}, [])

	return (
		<div className="users">
			{user.map((user) => (
				<User key={user.id} user={user} />
			))}
		</div>
	)
}

export default Users
