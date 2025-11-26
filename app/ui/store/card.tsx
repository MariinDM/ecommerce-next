export default function Card() {
  return (
    <div className="border rounded-lg p-4">
      <h2 className="text-lg font-semibold mb-2">Product Title</h2>
      <p className="text-gray-600 mb-4">
        This is a brief description of the product.
      </p>
      <div className="flex justify-between items-center">
        <span className="text-xl font-bold">$29.99</span>
        <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
          Add to Cart
        </button>
      </div>
    </div>
  );
}
