import React from 'react'
import { Link } from 'react-router-dom'

const User = ({ user }) => {
	const { name, username, email, id } = user
	return (
		<div>
			<div className="user">
				<h3>Name: {name}</h3>
				<p>userName: {username}</p>
				<h4>Email: {email}</h4>
				<button>
					<Link to={`/user/${id}`}>see user details</Link>
				</button>
			</div>
		</div>
	)
}

export default User
