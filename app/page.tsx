import Image from "next/image";
import Link from "next/link";
import { Clock, Truck, Star, ShieldCheck } from "lucide-react";

export default function Home() {
  return (
    <main>
      {/* Hero section */}
      <section className="bg-brand px-6 py-16 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-2">
          {/* Left side: text */}
          <div>
            <h1 className="text-3xl font-bold md:text-4xl">
              Authentic Nepali Cuisine Delivered to Your Doorstep
            </h1>

            <p className="mt-6 text-lg">
              Enjoy delicious food, premium liquor, and quality meat available
              24/7 in Kathmandu, Lalitpur, and Bhaktapur.
            </p>

            <div className="mt-8 flex gap-4">
              <Link
                href="/order"
                className="rounded-xl bg-white px-8 py-4 text-brand"
              >
                Order Now →
              </Link>
              <Link
                href="/services"
                className="rounded-xl bg-brand-dark px-8 py-4 text-white"
              >
                View Services
              </Link>
            </div>

            <div className="mt-12 flex gap-10">
              <div>
                <p className="text-xl">1000+</p>
                <p>Happy Customers</p>
              </div>
              <div>
                <p className="text-xl">500+</p>
                <p>Daily Order</p>
              </div>
              <div>
                <p className="text-xl">4.8 ★</p>
                <p>Average Rating</p>
              </div>
            </div>
          </div>

          {/* Right side: image placeholder */}
          <Image
            src="/hero.png"
            alt="Food delivery application"
            width={700}
            height={700}
            priority
            className="h-auto w-full rounded-2xl"
          />
        </div>
      </section>
    </main>
  );
}