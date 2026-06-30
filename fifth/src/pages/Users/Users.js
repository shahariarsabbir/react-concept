import React from 'react'
import { useLoaderData } from 'react-router-dom'
import User from './User'
import './User.css'

const Users = () => {
	const users = useLoaderData()
	return (
		<div>
			<h1>Users</h1>
			<div className="users">
				{users.map((user) => (
					<User user={user}></User>
				))}
			</div>
		</div>
	)
}

export default Users
