import Link from 'next/link';

export default function Header() {
  return (
    <header className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-600 text-white shadow-2xl overflow-hidden">
      {/* Background Textile Weave Pattern */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width=%2240%22%20height=%2240%22%20viewBox=%220%200%2040%2040%22%20xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg%20fill=%22none%22%20stroke=%22%23ffffff15%22%20stroke-width=%221%22%3E%3Cpath%20d=%22M0%2010h40M0%2030h40M10%200v40M30%200v40%22/%3E%3C/g%3E%3C/svg%3E')] opacity-20 animate-pulse"></div>

      <div className="container mx-auto px-6 py-8 flex items-center justify-between relative z-10">
        {/* Logo and Brand */}
        <div className="flex items-center space-x-3">
          {/* Textile Shuttle SVG Logo */}
          <Link href="/" className="flex items-center">
            <svg
              className="w-12 h-12 text-gray-300 hover:text-gray-100 transition-colors duration-500"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12 2L2 7L12 12L22 7L12 2Z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M2 17L12 22L22 17"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M2 12L12 17L22 12"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
          <div className="text-3xl font-extrabold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-gray-100 to-gray-400">
            <Link href="/" className="hover:from-gray-200 hover:to-gray-500 transition-all duration-500">
              TextileLoom
            </Link>
          </div>
          <span className="text-xs font-light text-gray-300 opacity-75 tracking-widest hidden lg:block">
            Artistry in Every Thread
          </span>
        </div>

        {/* Navigation */}
        <nav className="hidden lg:flex space-x-10">
          <Link
            href="/about"
            className="text-gray-200 text-lg font-semibold relative group transition-all duration-500"
          >
            About
            <span className="absolute left-0 bottom-0 w-0 h-1 bg-gradient-to-r from-gray-300 to-gray-100 group-hover:w-full transition-all duration-500 ease-in-out transform group-hover:scale-110 origin-left"></span>
          </Link>
          <Link
            href="/products"
            className="text-gray-200 text-lg font-semibold relative group transition-all duration-500"
          >
            Products
            <span className="absolute left-0 bottom-0 w-0 h-1 bg-gradient-to-r from-gray-300 to-gray-100 group-hover:w-full transition-all duration-500 ease-in-out transform group-hover:scale-110 origin-left"></span>
          </Link>
          <Link
            href="/sustainability"
            className="text-gray-200 text-lg font-semibold relative group transition-all duration-500"
          >
            Sustainability
            <span className="absolute left-0 bottom-0 w-0 h-1 bg-gradient-to-r from-gray-300 to-gray-100 group-hover:w-full transition-all duration-500 ease-in-out transform group-hover:scale-110 origin-left"></span>
          </Link>
          <Link
            href="/contact"
            className="text-gray-200 text-lg font-semibold relative group transition-all duration-500"
          >
            Contact
            <span className="absolute left-0 bottom-0 w-0 h-1 bg-gradient-to-r from-gray-300 to-gray-100 group-hover:w-full transition-all duration-500 ease-in-out transform group-hover:scale-110 origin-left"></span>
          </Link>
        </nav>

        {/* CTA Button */}
        <div className="hidden lg:block">
          <Link
            href="/shop"
            className="relative inline-block px-8 py-3 text-lg font-bold text-white bg-gradient-to-r from-gray-600 to-gray-700 rounded-full overflow-hidden group shadow-lg"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-gray-400 to-gray-200 transform translate-x-full group-hover:translate-x-0 transition-transform duration-700 ease-in-out"></span>
            <span className="relative z-10 group-hover:scale-105 transition-transform duration-300">Discover Now</span>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="lg:hidden">
          <button
            className="text-gray-200 hover:text-white focus:outline-none relative"
            aria-label="Toggle menu"
          >
            <svg
              className="w-10 h-10 transform transition-transform duration-300 hover:scale-110 hover:rotate-12"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              ></path>
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}