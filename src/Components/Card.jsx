const Card = ({ img, title, price }) => {
  return (
    <div className="w-70 p-4 border border-gray-200 rounded-lg">
      <img src={img} alt={title} className="w-full h-40 object-contain" />
      <h3 className="mt-3 text-lg">{title}</h3>
      <p>${price}</p>
    </div>
  )
}

export default Card
