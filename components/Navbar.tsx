import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  return (
    <header className="flex items-center justify-between bg-white px-6 py-4">
      <Link href="/">
        <Image src="/logo.svg" alt="Echonet Food Delivery" width={180} height={48} priority />
      </Link>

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