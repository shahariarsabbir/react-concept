import React from 'react'
import { useLoaderData } from 'react-router-dom'
import './UserDetails.css'

const UserDetails = () => {
	const user = useLoaderData()
	console.log(user)

	const { name, username, email, address, phone, company } = user
	return (
		<div>
			<h1>user details </h1>
			<div className="userdetails-outer">
				<div className="userdetails-inside">
					<h3>NAME: {name}</h3>
					<p>USERNAME: {username} </p>
					<p>ADDRESS: {address.city} </p>
					<b>PHONE: {phone}</b>
					<p>COMPANY: {company.name} </p>
				</div>
			</div>
		</div>
	)
}

export default UserDetails
