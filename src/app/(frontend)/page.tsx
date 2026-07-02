import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-black">
      {/* Background Image */}
      <Image
        src="/CYBER.png"
        alt="Cybertruck in a field of flowers"
        fill
        className="object-cover object-center"
        priority
      />

      {/* Navbar overlay */}
      <nav className="absolute top-0 w-full z-10 pt-8 pb-4 flex justify-center items-center">
        <ul className="flex space-x-8 md:space-x-16 text-white/90 text-sm md:text-base tracking-wide font-light items-center drop-shadow-md">
          <li>
            <Link href="#energy" className="hover:text-white transition-colors">Energy</Link>
          </li>
          <li>
            <Link href="#prices" className="hover:text-white transition-colors">Prices</Link>
          </li>
          <li className="px-4 text-2xl md:text-3xl font-serif text-white drop-shadow-lg opacity-90">
            <Link href="/">T</Link>
          </li>
          <li>
            <Link href="#about" className="hover:text-white transition-colors">About</Link>
          </li>
          <li>
            <Link href="#contact" className="hover:text-white transition-colors">Contact</Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}
