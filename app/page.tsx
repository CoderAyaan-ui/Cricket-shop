export default function Home() {
  return (
    <div>
      <section className="py-8">
        <h1 className="text-3xl font-bold text-olive-700">Welcome to CricketShop</h1>
        <p className="mt-3 text-gray-600">Find high-quality cricket equipment — bats, balls, pads, helmets and more.</p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="border rounded p-4">Featured Bats</div>
        <div className="border rounded p-4">Featured Balls</div>
        <div className="border rounded p-4">New Arrivals</div>
      </section>
    </div>
  )
}