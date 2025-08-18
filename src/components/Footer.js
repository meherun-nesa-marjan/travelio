import Link from "next/link";
import { PiButterflyLight } from "react-icons/pi";

export default function Footer() {
  return (
   <div className="bg-white">
     <footer className="footer mx-auto max-w-7xl sm:footer-horizontal text-base-content p-10">
      {/* Brand & Contact */}
      <aside>
        <Link href="/" aria-label="Travelio Home">
          <div className="flex flex-col items-start gap-2">
            <PiButterflyLight size={50} className="text-[#137257]" />
            <span className="font-bold text-lg">Travelio</span>
            <span className="text-sm font-medium">Tour Operator</span>
          </div>
        </Link>
        <address className="not-italic mt-4 text-sm leading-relaxed">
          <p>
            <span className="font-semibold">Address:</span> 123 Travel Street, Dhaka, Bangladesh
          </p>
          <p>
            <span className="font-semibold">Phone:</span> +880 1234 567890
          </p>
          <p>
            <span className="font-semibold">Email:</span> info@travelio.com
          </p>
        </address>
      </aside>

      {/* Services */}
      <nav>
        <h6 className="footer-title">Services</h6>
        <a href="#" className="link link-hover">Branding</a>
        <a href="#" className="link link-hover">Design</a>
        <a href="#" className="link link-hover">Marketing</a>
        <a href="#" className="link link-hover">Advertisement</a>
      </nav>

      {/* Company */}
      <nav>
        <h6 className="footer-title">Company</h6>
        <a href="#" className="link link-hover">About us</a>
        <a href="#" className="link link-hover">Contact</a>
        <a href="#" className="link link-hover">Jobs</a>
        <a href="#" className="link link-hover">Press kit</a>
      </nav>

      {/* Legal */}
      <nav>
        <h6 className="footer-title">Legal</h6>
        <a href="#" className="link link-hover">Terms of use</a>
        <a href="#" className="link link-hover">Privacy policy</a>
        <a href="#" className="link link-hover">Cookie policy</a>
      </nav>
    </footer>
   </div>
  );
}
