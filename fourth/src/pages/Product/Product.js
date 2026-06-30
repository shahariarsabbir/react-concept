import React from 'react'
import './Product.css'
import 'bootstrap-icons/font/bootstrap-icons.css'

const Product = ({ product, handleAddToCart }) => {
	const { name, seller, img, price, rating } = product
	return (
		<div className="product">
			<img src={img} alt="" />
			<div className="product-info">
				<p className="product-name">{name}</p>
				<p className="product-price">PRICE: {price}</p>
				<p>
					<small>Seller: {seller}</small>
				</p>
				<p>
					<small>Ratings: {rating}</small>
				</p>
			</div>
			<button className="btn-cart" onClick={() => handleAddToCart(product)}>
				<i className="bi bi-cart4"> &nbsp; add to cart</i>
			</button>
		</div>
	)
}

export default Product
