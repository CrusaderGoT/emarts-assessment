import { footerLinks } from "@/data/footer-links";
import { ShoppingBag } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-gray-900 text-gray-400 mt-12">
            <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-2 md:grid-cols-4 gap-8">
                <div className="col-span-2 md:col-span-1 space-y-3">
                    <div className="flex items-center gap-2">
                        <ShoppingBag size={22} className="text-orange-500" />
                        <span className="text-white font-bold text-xl">
                            E-Marts
                        </span>
                    </div>
                    <p className="text-sm leading-relaxed">
                        You order, we deliver to your doorstep. Fast, reliable,
                        and convenient shopping across Nigeria.
                    </p>

                    <div className="flex gap-2 pt-1">
                        <span className="text-xs bg-gray-800 border border-gray-700 px-3 py-1.5 rounded cursor-pointer hover:border-orange-500 transition-colors">
                            Google Play
                        </span>
                        <span className="text-xs bg-gray-800 border border-gray-700 px-3 py-1.5 rounded cursor-pointer hover:border-orange-500 transition-colors">
                            App Store
                        </span>
                    </div>
                </div>

                {footerLinks.map((section) => (
                    <div key={section.heading}>
                        <h4 className="text-white font-semibold text-sm mb-3">
                            {section.heading}
                        </h4>
                        <ul className="space-y-2">
                            {section.links.map((link) => (
                                <li key={link}>
                                    <a
                                        href="#"
                                        className="text-sm hover:text-orange-500 transition-colors"
                                    >
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>

            <div className="border-t border-gray-800">
                <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
                    <p className="text-xs">© Copyright 2026 | E-Marts Team</p>

                    <div className="flex items-center gap-3">
                        <span className="text-xs text-gray-500">
                            We accept:
                        </span>
                        <div className="flex gap-2">
                            <div className="bg-white rounded px-2 py-1">
                                <span className="text-xs font-bold text-gray-800">
                                    VISA
                                </span>
                            </div>
                            <div className="bg-white rounded px-2 py-1">
                                <span className="text-xs font-bold text-orange-600">
                                    MC
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
