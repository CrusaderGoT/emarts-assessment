import { Product } from "@/types/product";
import Image from "next/image";

interface ProductCardProps {
    product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
    const hasDiscount =
        product.sale_price > 0 && product.sale_price < product.price;

    const isLowStock = product.quantity <= 5;

    const displayImage =
        product.gallery.length > 0 ? product.gallery[0] : product.image;

    return (
        <div className="bg-white border border-gray-200 rounded-md overflow-hidden hover:shadow-md transition-shadow cursor-pointer group">
            <div className="relative w-full aspect-square bg-gray-100 overflow-hidden">
                <Image
                    src={displayImage}
                    alt={product.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                    sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                    unoptimized
                    loading="eager"
                />

                {hasDiscount && (
                    <span className="absolute top-2 left-2 bg-red-500 text-white text-[10px] font-semibold px-2 py-0.5 rounded">
                        SALE
                    </span>
                )}

                <span
                    className={`absolute top-2 right-2 text-[10px] font-semibold px-2 py-0.5 rounded ${
                        isLowStock
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-green-100 text-green-700"
                    }`}
                >
                    {isLowStock ? "Few Units Left" : "In Stock"}
                </span>
            </div>

            <div className="p-3 space-y-1">
                <h3 className="text-sm font-medium text-gray-800 line-clamp-2 leading-snug">
                    {product.name}
                </h3>

                <p className="text-xs text-gray-400">
                    {product.vendor_business_name}
                </p>

                <div className="flex items-center gap-2 pt-1">
                    {hasDiscount ? (
                        <>
                            <span className="text-sm font-bold text-orange-500">
                                ₦{product.sale_price.toLocaleString()}
                            </span>
                            <span className="text-xs text-gray-400 line-through">
                                ₦{product.price.toLocaleString()}
                            </span>
                        </>
                    ) : (
                        <span className="text-sm font-bold text-orange-500">
                            ₦{product.price.toLocaleString()}
                        </span>
                    )}
                </div>
            </div>
        </div>
    );
}
