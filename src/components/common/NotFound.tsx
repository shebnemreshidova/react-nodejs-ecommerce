import img from '../../assets/search.png'

const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center ">
      <img src={img} alt="Not Found" />
      <h1 className="text-4xl font-bold mt-4">No more products</h1>
      <p className="text-lg mt-2">Sorry, there are no more products to display.</p>
    </div>
  )
}

export default NotFound