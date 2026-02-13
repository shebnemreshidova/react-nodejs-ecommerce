import { Link } from 'react-router-dom'
import img from '../assets/not-found.png'
const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <img src={img} alt="Not Found" />
      <h1 className="text-4xl font-bold mt-4">404 - Page Not Found</h1>
      <p className="text-lg mt-2">Sorry, the page you are looking for does not exist.</p>
      <Link to="/" className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
        Go Back Home
      </Link>
    </div>
  )
}

export default NotFound