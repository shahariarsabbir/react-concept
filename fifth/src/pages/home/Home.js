import React from 'react'
import './Home.css'
import { Link } from 'react-router-dom'

const Home = () => {
	return (
		<div>
			<div className="home-outer">
				<div className="right-side-content">
					<h1>HELLO WORLD</h1>
				</div>
				<div className="left-side-content">
					<p>
						Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptate
						architecto officia, nobis eius omnis quidem, optio consequuntur
						eligendi explicabo quos, veniam libero modi aut. Cum eius quos
						fugiat voluptatum magni?
					</p>
					<p>
						Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptate
						architecto officia, nobis eius omnis quidem, optio consequuntur
						eligendi explicabo quos, veniam libero modi aut. Cum eius quos
						fugiat voluptatum magni?
					</p>
					<p>
						Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptate
						architecto officia, nobis eius omnis quidem, optio consequuntur
						eligendi explicabo quos, veniam libero modi aut. Cum eius quos
						fugiat voluptatum magni?
					</p>

					<Link className="list-item">features</Link>
					<div className="list">
						<Link className="list-item">features</Link>
					</div>
					<div className="list">
						<Link className="list-item">features</Link>
					</div>
					<div className="list">
						<Link className="list-item">features</Link>
					</div>
					<div className="list">
						<Link className="list-item">features</Link>
					</div>
				</div>
			</div>
			<section className="">
				<div className="home-main-content">
					<h1>Content Goes here</h1>
				</div>
			</section>
		</div>
	)
}

export default Home
