import React from 'react'

const Footer = () => {
	return (
		<footer className="bg-dark text-white pt-5 pb-3 mt-5">
			<div className="container">
				<div className="row text-center text-md-start">
					{/* Brand */}
					<div className="col-md-4 mb-4">
						<h5 className="fw-bold">BANGLAcom</h5>
						<p className="text-secondary">
							Your trusted online shopping destination in Bangladesh.
						</p>
					</div>

					{/* Quick Links */}
					<div className="col-md-4 mb-4">
						<h6 className="fw-bold">Quick Links</h6>
						<ul className="list-unstyled">
							<li>
								<a href="/home" className="text-secondary text-decoration-none">
									Home
								</a>
							</li>
							<li>
								<a
									href="/about"
									className="text-secondary text-decoration-none"
								>
									About
								</a>
							</li>
							<li>
								<a
									href="/signup"
									className="text-secondary text-decoration-none"
								>
									Sign Up
								</a>
							</li>
							<li>
								<a
									href="/signin"
									className="text-secondary text-decoration-none"
								>
									Sign In
								</a>
							</li>
						</ul>
					</div>

					{/* Contact */}
					<div className="col-md-4 mb-4">
						<h6 className="fw-bold">Contact Us</h6>
						<p className="text-secondary mb-1">
							📍 Fullbari, Bogura Sadar-5800
						</p>
						<p className="text-secondary mb-1">
							📍 Bogura, Rajshahi, Bangladesh
						</p>
						<p className="text-secondary mb-1">
							✉️ smshahariarsabbir911@gmail.com
						</p>
					</div>
				</div>

				{/* Divider */}
				<hr className="border-secondary" />

				{/* Bottom */}
				<div className="text-center text-secondary small">
					© {new Date().getFullYear()} BANGLAcom. All rights reserved by{' '}
					<span className="text-white">@smshahariarsabbir</span>
				</div>
			</div>
		</footer>
	)
}

export default Footer
