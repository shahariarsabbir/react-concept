import React from 'react'
import { NavLink } from 'react-router-dom'
import './Header.css'

const Header = () => {
	return (
		<div>
			<nav className="navbar">
				<NavLink
					to="/home"
					className={({ isActive }) => (isActive ? 'active' : undefined)}
				>
					Home
				</NavLink>
				<NavLink to="/about">About</NavLink>
				<NavLink to="/products">Product</NavLink>
				<NavLink to="/users">Users</NavLink>
				<NavLink to="/blog">Blog</NavLink>
				<NavLink to="/sign-in">Sign in</NavLink>
				<NavLink to="/sign-up">Sign up</NavLink>
			</nav>
		</div>
	)
}

export default Header
