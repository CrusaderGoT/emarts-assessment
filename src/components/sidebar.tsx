"use client";

import { DiscountFilter, FilterOptions } from "@/lib/filter-products";
import { ArrowLeft, X } from "lucide-react";
import { useState } from "react";

interface SidebarProps {
    filters: FilterOptions;
    onDiscountChange: (value: DiscountFilter) => void;
    onPriceChange: (min: number | "", max: number | "") => void;
    maxPrice: number;
    minPrice: number;
    clearFilterAndSort: () => void;
    activeFilters: string[];
    isDrawer?: boolean;
    isOpen?: boolean;
    onClose?: () => void;
}

export default function Sidebar({
    filters,
    onDiscountChange,
    onPriceChange,
    isDrawer = false,
    isOpen = false,
    onClose,
    maxPrice,
    minPrice,
    clearFilterAndSort,
    activeFilters,
}: SidebarProps) {
    const [minInput, setMinInput] = useState<string>(
        filters.minPrice === "" ? "" : String(filters.minPrice)
    );
    const [maxInput, setMaxInput] = useState<string>(
        filters.maxPrice === "" ? "" : String(filters.maxPrice)
    );

    const clearPriceSort = () => {
        setMaxInput("");
        setMinInput("");
    };

    const handleSavePrice = () => {
        const min = minInput === "" ? "" : Number(minInput);
        const max = maxInput === "" ? "" : Number(maxInput);
        onPriceChange(min as number | "", max as number | "");
    };

    const discountOptions: { label: string; value: DiscountFilter }[] = [
        { label: "Show All", value: "all" },
        { label: "With Discount", value: "with-discount" },
        { label: "Without Discount", value: "without-discount" },
    ];

    const categories = ["Men's Clothing"];

    const content = (
        <div className="space-y-6">
            {isDrawer && (
                <div className="flex items-center justify-center pb-2 border-b border-gray-200">
                    <button
                        onClick={onClose}
                        className="text-gray-500 mr-auto hover:text-orange-500 transition-colors"
                    >
                        <ArrowLeft size={20} />
                    </button>
                    <span className="font-semibold text-gray-800">Filters</span>
                </div>
            )}

            <div className="flex justify-between">
                <span className="font-semibold text-gray-800">Filters</span>

                <button
                    className="text-gray-400 text-xs"
                    onClick={clearFilterAndSort}
                >
                    Clear All
                </button>
            </div>

            {activeFilters.length > 0 && (
                <div className="flex gap-4">
                    {activeFilters.map((f) => (
                        <span
                            key={`${f}`}
                            className="inline-flex items-center rounded-md bg-gray-50 px-2 py-1 text-xs font-medium text-gray-600 inset-ring inset-ring-gray-500/10"
                        >
                            <div className="flex justify-between items-center gap-1">
                                {f}
                                <button>
                                    <X size={12} />
                                </button>
                            </div>
                        </span>
                    ))}
                </div>
            )}

            <div className="bg-white border border-gray-200 rounded-md p-4">
                <h3 className="font-semibold text-gray-800 mb-3">
                    Mens-Clothing
                </h3>
                <div className="space-y-2">
                    {discountOptions.map((option) => (
                        <label
                            key={option.value}
                            className="flex items-center gap-2 cursor-pointer text-sm text-gray-600 hover:text-orange-500"
                        >
                            <input
                                type="radio"
                                name={
                                    isDrawer
                                        ? "discount-drawer"
                                        : "discount-sidebar"
                                }
                                value={option.value}
                                checked={
                                    filters.discountFilter === option.value
                                }
                                onChange={() => onDiscountChange(option.value)}
                                className=" accent-orange-700"
                            />
                            {option.label}
                        </label>
                    ))}
                </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-md p-4">
                <h3 className="font-semibold text-gray-800 mb-3">
                    Price Filter
                </h3>
                <div className="flex items-center gap-2 mb-3">
                    <div className="flex-1">
                        <label className="text-xs text-gray-500 mb-1 block">
                            ₦{minPrice}
                        </label>
                        <input
                            type="number"
                            value={minInput}
                            onChange={(e) => setMinInput(e.target.value)}
                            placeholder="Min"
                            className="w-full border border-gray-300 rounded px-2 py-1.5 text-sm outline-none focus:border-orange-400"
                        />
                    </div>

                    <div className="flex-1">
                        <label className="text-xs text-gray-500 mb-1 block">
                            ₦{maxPrice}
                        </label>
                        <input
                            type="number"
                            value={maxInput}
                            onChange={(e) => setMaxInput(e.target.value)}
                            placeholder="Max"
                            className="w-full border border-gray-300 rounded px-2 py-1.5 text-sm outline-none focus:border-orange-400"
                        />
                    </div>
                </div>
                <div className="flex justify-between items-center w-full">
                    <button
                        onClick={clearPriceSort}
                        className="hover:text-gray-600 text-black text-sm py-2 rounded transition-colors"
                    >
                        Clear
                    </button>
                    <button
                        onClick={handleSavePrice}
                        className="hover:text-orange-400 text-orange-500 text-sm py-2 rounded transition-colors"
                    >
                        Save
                    </button>
                </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-md p-4">
                <h3 className="font-semibold text-gray-800 mb-3">Categories</h3>
                <ul className="space-y-2">
                    {categories.map((cat) => (
                        <li
                            key={cat}
                            className="text-sm text-gray-600 hover:text-orange-500 cursor-pointer transition-colors"
                        >
                            {cat}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );

    // drawer
    if (isDrawer) {
        return (
            <>
                <div
                    onClick={onClose}
                    className={`fixed inset-0 bg-black/40 z-40 transition-opacity duration-300 lg:hidden ${
                        isOpen
                            ? "opacity-100 pointer-events-auto"
                            : "opacity-0 pointer-events-none"
                    }`}
                />

                <div
                    className={`fixed top-0 left-0 h-full w-90 bg-gray-50 z-50 p-4 overflow-y-auto shadow-xl transition-transform duration-300 ease-in-out lg:hidden ${
                        isOpen ? "translate-x-0" : "-translate-x-full"
                    }`}
                >
                    {content}
                </div>
            </>
        );
    }

    return (
        <aside className="w-64 flex-shrink-0 space-y-6 hidden lg:block">
            {content}
        </aside>
    );
}
