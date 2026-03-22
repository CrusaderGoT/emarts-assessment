"use client";

import ProductCard from "@/components/product-card";
import Sidebar from "@/components/sidebar";
import { products } from "@/data/products";
import {
    DiscountFilter,
    filterAndSortProducts,
    FilterOptions,
    getActivePrice,
    SortOption,
} from "@/lib/filter-products";
import { ChevronDown, SlidersHorizontal } from "lucide-react";
import { useMemo, useState } from "react";

export default function SearchPage() {
    const defaultFilter: FilterOptions = {
        sort: "highest",
        discountFilter: "all",
        minPrice: "",
        maxPrice: "",
    };
    const [filters, setFilters] = useState<FilterOptions>(defaultFilter);

    const activeFilters = useMemo(() => {
        return Object.values(filters)
            .filter((v) => !!v)
            .map((f) => `${f}`);
    }, [filters]);

    const [sortOpen, setSortOpen] = useState(false);
    const [drawerOpen, setDrawerOpen] = useState(false);

    const filteredProducts = useMemo(
        () => filterAndSortProducts(products, filters),
        [filters]
    );

    const handleDiscountChange = (value: DiscountFilter) => {
        setFilters((prev) => ({ ...prev, discountFilter: value }));
    };

    const handlePriceChange = (min: number | "", max: number | "") => {
        setFilters((prev) => ({ ...prev, minPrice: min, maxPrice: max }));
    };

    const handleSortChange = (value: SortOption) => {
        setFilters((prev) => ({ ...prev, sort: value }));
        setSortOpen(false);
    };

    const clearFilterAndSort = () => {
        setFilters(defaultFilter);
    };

    const sortLabels: Record<SortOption, string> = {
        lowest: "Lowest Price",
        highest: "Highest Price",
    };

    const { maxPrice, minPrice } = useMemo(() => {
        if (filteredProducts.length === 0) {
            return { maxPrice: 0, minPrice: 0 };
        }

        const initial = { max: -Infinity, min: Infinity };

        const { max, min } = filteredProducts.reduce((acc, prod) => {
            const price = getActivePrice(prod);
            return {
                max: Math.max(acc.max, price),
                min: Math.min(acc.min, price),
            };
        }, initial);

        return { maxPrice: max, minPrice: min };
    }, [filteredProducts]);

    const sharedSidebarProps = {
        filters,
        onDiscountChange: handleDiscountChange,
        onPriceChange: handlePriceChange,
        maxPrice: maxPrice,
        minPrice: minPrice,
        clearFilterAndSort: clearFilterAndSort,
        activeFilters: activeFilters,
    };

    return (
        <div className="max-w-7xl mx-auto px-4 py-6">
            <Sidebar
                {...sharedSidebarProps}
                isDrawer
                isOpen={drawerOpen}
                onClose={() => setDrawerOpen(false)}
            />

            <nav className="text-sm text-gray-500 mb-6 flex items-center gap-1">
                <a href="#" className="hover:text-orange-500 transition-colors">
                    Home
                </a>
                <span>›</span>
                <a href="#" className="hover:text-orange-500 transition-colors">
                    Market
                </a>
                <span>›</span>
                <a href="#" className="hover:text-orange-500 transition-colors">
                    Search
                </a>
                <span>›</span>
                <span className="text-gray-800 font-medium">Mens-clothing</span>
            </nav>

            <div className="flex gap-6 items-start">
                <Sidebar {...sharedSidebarProps} />

                <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
                        <div className="flex items-center gap-3">
                            <button
                                onClick={() => setDrawerOpen(true)}
                                className="lg:hidden flex items-center gap-2 border border-gray-300 rounded-md px-3 py-2 text-sm text-gray-700 hover:border-orange-400 transition-colors bg-white"
                            >
                                <SlidersHorizontal size={16} />
                                Filters
                            </button>

                            <h1 className="text-lg font-semibold text-gray-800">
                                Men&apos;s Clothing{" "}
                                <span className="text-gray-400 font-normal text-base">
                                    ({filteredProducts.length} products found)
                                </span>
                            </h1>
                        </div>

                        <div className="relative">
                            <button
                                onClick={() => setSortOpen((prev) => !prev)}
                                className="flex items-center gap-2 border border-gray-300 rounded-md px-3 py-2 text-sm text-gray-700 hover:border-orange-400 transition-colors bg-white"
                            >
                                Sort by: {sortLabels[filters.sort]}
                                <ChevronDown
                                    size={16}
                                    className={`transition-transform ${
                                        sortOpen ? "rotate-180" : ""
                                    }`}
                                />
                            </button>

                            {sortOpen && (
                                <div className="absolute right-0 mt-1 bg-white border border-gray-200 rounded-md shadow-md z-10 w-44">
                                    {(
                                        Object.keys(sortLabels) as SortOption[]
                                    ).map((key) => (
                                        <button
                                            key={key}
                                            onClick={() =>
                                                handleSortChange(key)
                                            }
                                            className={`w-full text-left px-4 py-2 text-sm hover:bg-orange-50 hover:text-orange-500 transition-colors ${
                                                filters.sort === key
                                                    ? "text-orange-500 font-medium"
                                                    : "text-gray-700"
                                            }`}
                                        >
                                            {sortLabels[key]}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    {filteredProducts.length === 0 ? (
                        <div className="text-center py-20 text-gray-400">
                            <p className="text-lg">
                                No products match your filters.
                            </p>
                            <p className="text-sm mt-1">
                                Try adjusting the price range or discount
                                filter.
                            </p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                            {filteredProducts.map((product) => (
                                <ProductCard
                                    key={product.id}
                                    product={product}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
