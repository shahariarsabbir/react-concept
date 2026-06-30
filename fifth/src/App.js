import logo from './logo.svg'
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Main from './Layout/Main'
import Home from './pages/home/Home'
import About from './pages/About/About'
import SignIn from './pages/Form/Signin/SignIn'
import SignUp from './pages/Form/Register/SignUp'
import Users from './pages/Users/Users'
import Products from './pages/Product/Products'
import UserDetails from './pages/Users/UserDetails/UserDetails'
import Blog from './pages/Blog/Blog'

function App() {
	const router = createBrowserRouter([
		{
			path: '/',
			element: <Main></Main>,
			children: [
				{ path: '/home', element: <Home /> },
				{ path: '/about', element: <About /> },
				{ path: '/blog', element: <Blog /> },

				{ path: '/sign-in', element: <SignIn /> },
				{ path: '/sign-up', element: <SignUp /> },
				{
					path: '/users',
					element: <Users />,
					loader: async () => {
						return fetch('https://jsonplaceholder.typicode.com/users')
					},
				},
				{
					path: '/user/:userId',
					element: <UserDetails />,
					loader: async ({ params }) => {
						return fetch(
							`https://jsonplaceholder.typicode.com/users/${params.userId}`,
						)
					},
				},

				{ path: '/products', element: <Products /> },
			],
		},
	])
	return (
		<div className="App">
			<RouterProvider router={router}></RouterProvider>
		</div>
	)
}

export default App
