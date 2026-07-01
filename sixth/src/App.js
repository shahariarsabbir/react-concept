import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import Main from './components/layout/Main'
import Users from './components/users/Users'
import Home from './components/home/Home'
import Food from './components/food/Food'

function App() {
	const router = createBrowserRouter([
		{
			path: '/',
			element: <Main />,
			children: [
				{
					index: true,
					element: <Home />,
				},
				{
					path: 'users',
					element: <Users />,
				},
				{
					path: 'home',
					element: <Home />,
				},
				{
					path: 'food',
					element: <Food />,
					loader: async () => {
						const res = await fetch(
							`https://www.themealdb.com/api/json/v1/1/categories.php`,
						)
						return res.json()
					},
				},
			],
		},
	])

	return (
		<div className="App">
			<RouterProvider router={router} />
		</div>
	)
}

export default App
