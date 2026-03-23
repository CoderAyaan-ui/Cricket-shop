import Image from 'next/image'
import Link from 'next/link'

export default function Home() {
  return (
    <div>
      <section className="py-8 text-center">
        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 bg-olive-600 rounded-full flex items-center justify-center">
            <span className="text-white text-2xl font-bold">CS</span>
          </div>
        </div>
        <h1 className="text-4xl font-bold text-olive-700 mb-4">Welcome to CricketShop</h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">Find high-quality cricket equipment — bats, balls, pads, helmets and more.</p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 py-12">
        <Link href="/bats" className="group cursor-pointer block">
          <div className="bg-gradient-to-br from-olive-50 to-olive-100 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            <h3 className="text-2xl font-semibold text-olive-800 mb-4 text-center font-serif">Bat</h3>
            <div className="relative w-full h-48 rounded-lg overflow-hidden mb-4">
              <Image
                src="/images/Bat.webp"
                alt="Cricket Bat"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <p className="text-center text-gray-700 font-medium">Premium Cricket Bats</p>
          </div>
        </Link>

        <Link href="/balls" className="group cursor-pointer block">
          <div className="bg-gradient-to-br from-olive-50 to-olive-100 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            <h3 className="text-2xl font-semibold text-olive-800 mb-4 text-center font-serif">Balls</h3>
            <div className="relative w-full h-48 rounded-lg overflow-hidden mb-4">
              <Image
                src="/images/BALLS.webp"
                alt="Cricket Ball"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <p className="text-center text-gray-700 font-medium">Professional Cricket Balls</p>
          </div>
        </Link>

        <Link href="/equipment" className="group cursor-pointer block">
          <div className="bg-gradient-to-br from-olive-50 to-olive-100 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            <h3 className="text-2xl font-semibold text-olive-800 mb-4 text-center font-serif">Other Equipment</h3>
            <div className="relative w-full h-48 rounded-lg overflow-hidden mb-4">
              <Image
                src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop"
                alt="Cricket Equipment"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <p className="text-center text-gray-700 font-medium">Pads, Gloves & Helmets</p>
          </div>
        </Link>
      </section>

      <section className="py-12 bg-olive-50 rounded-lg mx-4 md:mx-8">
        <h2 className="text-3xl font-bold text-olive-700 text-center mb-6">Description</h2>
        <p className="text-lg text-gray-700 text-center max-w-3xl mx-auto px-4">
          We are passionate about cricket and committed to providing players with high-quality equipment they can rely on. Our store offers a wide range of carefully selected gear designed to enhance performance and durability. Whether you are just starting out or a seasoned player, we aim to equip every cricketer with the tools they need to succeed on the field.
        </p>
      </section>
    </div>
  )
}