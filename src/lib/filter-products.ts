import { Product } from "@/types/product";

export type SortOption = "lowest" | "highest";
export type DiscountFilter = "all" | "with-discount" | "without-discount";

export interface FilterOptions {
    sort: SortOption;
    discountFilter: DiscountFilter;
    minPrice: number | "";
    maxPrice: number | "";
}

export function filterAndSortProducts(
    products: Product[],
    options: FilterOptions
): Product[] {
    let result = [...products];

    // discount filter
    if (options.discountFilter === "with-discount") {
        result = result.filter((p) => p.sale_price > 0);
    } else if (options.discountFilter === "without-discount") {
        result = result.filter((p) => p.sale_price === 0);
    }

    // price range filter
    if (options.minPrice !== "") {
        result = result.filter((p) => {
            const activePrice = getActivePrice(p);
            return activePrice >= (options.minPrice as number);
        });
    }

    if (options.maxPrice !== "") {
        result = result.filter((p) => {
            const activePrice = getActivePrice(p);
            return activePrice <= (options.maxPrice as number);
        });
    }

    // sort
    result.sort((a, b) => {
        const priceA = a.sale_price > 0 ? a.sale_price : a.price;
        const priceB = b.sale_price > 0 ? b.sale_price : b.price;

        return options.sort === "lowest" ? priceA - priceB : priceB - priceA;
    });

    return result;
}

/** get sale_price if active, otherwise regular price */
export function getActivePrice(product: Product) {
    return product.sale_price > 0 ? product.sale_price : product.price;
}
