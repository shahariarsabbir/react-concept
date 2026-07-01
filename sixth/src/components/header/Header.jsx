import React from 'react'
import { NavLink } from 'react-router-dom'
import './header.css'

const Header = () => {
	return (
		<>
			<nav>
				<NavLink to="/home"> home</NavLink>
				<NavLink to="/users"> user</NavLink>
				<NavLink to="/food"> foods</NavLink>
			</nav>
		</>
	)
}

export default Header
