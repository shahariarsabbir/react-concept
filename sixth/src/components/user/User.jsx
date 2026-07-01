import React from 'react'
import './user.css'

const User = ({ user }) => {
	const { name, email, address } = user
	return (
		<div className="single-user">
			<h1>name: {name}</h1>
			<p>email: {email}</p>
			<address>city{address?.city}</address>
		</div>
	)
}

export default User
