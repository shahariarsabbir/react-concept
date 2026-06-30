import React, { useEffect, useState } from 'react'
import Product from '../Product/Product'
import Cart from '../Cart/Cart'
import './Shop.css'

const Shop = () => {
	const [products, setProducts] = useState([])
	const [cart, setCart] = useState([])

	useEffect(() => {
		fetch('products.json')
			.then((res) => res.json())
			.then((data) => setProducts(data))
			.catch((err) => console.error('Failed to load products:', err))
	}, [])
	const handleAddToCart = (selectedProduct) => {
		let newcart = []
		const exist = cart.find((product) => product.id === selectedProduct.id)
		if (!exist) {
			selectedProduct.quantity = 1
			newcart = [...cart, selectedProduct]
		} else {
			const rest = cart.filter((product) => product.id !== selectedProduct.id)
			exist.quantity = exist.quantity + 1
			newcart = [...rest, exist]
		}
		setCart(newcart)
	}
	const clearCart = () => {
		setCart([])
	}

	return (
		<div className="shop-container">
			<div className="product-container">
				{products.map((product) => (
					<Product
						key={product.id}
						product={product}
						handleAddToCart={handleAddToCart}
					/>
				))}
			</div>
			<div className="card-container">
				<Cart cart={cart} clearCart={clearCart}></Cart>
			</div>
		</div>
	)
}

export default Shop
