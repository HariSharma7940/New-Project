import Link from "next/link";

export default function Navbar() {
  return (
    <header className="flex items-center justify-between bg-white px-6 py-4">
      <div className="bg-red-200 px-4 py-3 text-sm">Logo Here</div>

      <nav className="flex gap-6 text-sm">
        <Link href="/">Home</Link>
        <Link href="/order">Order Now</Link>
        <Link href="/services">Services</Link>
        <Link href="/reviews">Reviews</Link>
        <Link href="/contact">Contact</Link>
      </nav>

      <div className="flex items-center gap-6 text-sm">
        <span className="text-green-400">Open 24/7</span>
        <Link href="/login">Login</Link>
        <button className="rounded-lg bg-brand px-4 py-2 text-white">
          Cart
        </button>
      </div>
    </header>
  );
}