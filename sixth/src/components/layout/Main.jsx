import React from 'react'
import { Outlet } from 'react-router-dom'
import Header from '../header/Header'
import Footer from '../footer/Footer'
import './main.css'

const Main = () => {
	return (
		<div className="main-layout">
			<Header />
			<Outlet />
			<Footer />
		</div>
	)
}

export default Main
