import React from 'react'

const Cart = (props) => {
	const { cart, clearCart } = props
	console.log(cart)

	let total = 0
	let quantity = 0
	let shipping = 0

	for (const product of cart) {
		quantity = quantity + product.quantity
		total = total + product.quantity * product.price
		const shippingValue =
			parseFloat(String(product.shipping).replace('$', '')) || 0
		shipping = shipping + shippingValue
	}

	const tax = parseFloat(0)
	const grandTotal = total + shipping + tax
	return (
		<div>
			<h6>Order Summary</h6>
			<p>Selected item: {quantity} </p>
			<p>Total price: $ {total.toFixed(2)}</p>
			<p>Total Shipping Charge: {shipping.toFixed(2)}</p>
			<p>Tax: $ 0</p>
			<h5>Grand Total: ${grandTotal.toFixed(2)}</h5>
			<button
				className="btn btn-outline-warning text-white border-white mt-1 btn-sm"
				onClick={clearCart}
			>
				Clear Cart
			</button>
			<br />
			<button className="btn btn-outline-success mt-2 text-white border-white btn-sm">
				<a className="text-decoration-none text-white" href="/review-order">
					Review Order
				</a>
			</button>
		</div>
	)
}

export default Cart
