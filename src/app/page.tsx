export default function Home() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-r from-green-700 to-lime-500 text-white text-center px-6 border-8 border-green-300">
      <h1 className="text-6xl font-extrabold mb-6">Farming Future</h1>
      <p className="text-lg max-w-2xl">
        Discover sustainable agriculture practices, modern technology, and success stories in farming.
      </p>
      <button className="mt-6 bg-white text-green-700 font-bold px-6 py-3 rounded-lg shadow hover:bg-green-100 transition">
        Learn More
      </button>
    </div>
  );
}
