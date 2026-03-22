"use client";

import { Bell, ChevronDown, Search, ShoppingCart, User } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function Header() {
    const [searchValue, setSearchValue] = useState("");

    return (
        <header className="w-full bg-white border-b border-gray-200 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-4">
                <Link href="/" className="flex-shrink-0">
                    <span className="text-2xl font-bold text-orange-500">
                        E-Marts
                    </span>
                </Link>

                <div className="flex-1 flex items-center border border-gray-300 rounded-md overflow-hidden">
                    <input
                        type="text"
                        value={searchValue}
                        onChange={(e) => setSearchValue(e.target.value)}
                        placeholder="Search products..."
                        className="flex-1 px-4 py-2 text-sm outline-none"
                    />
                    <button className="bg-orange-500 hover:bg-orange-600 px-4 py-2 text-white transition-colors">
                        <Search size={18} />
                    </button>
                </div>

                <div className="flex items-center gap-4 flex-shrink-0">
                    <button className="relative flex flex-col items-center text-gray-600 hover:text-orange-500 transition-colors">
                        <ShoppingCart size={22} />
                        <span className="text-xs mt-0.5">Cart</span>
                        <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center">
                            0
                        </span>
                    </button>

                    <button className="relative flex flex-col items-center text-gray-600 hover:text-orange-500 transition-colors">
                        <Bell size={22} />
                        <span className="text-xs mt-0.5">Alerts</span>
                    </button>

                    <button className="flex items-center gap-1 text-gray-600 hover:text-orange-500 transition-colors">
                        <User size={22} />
                        <span className="text-xs">Account</span>
                        <ChevronDown size={14} />
                    </button>
                </div>
            </div>
        </header>
    );
}
