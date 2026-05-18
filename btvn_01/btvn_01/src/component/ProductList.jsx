import ProductCard from "./ProductCard.jsx";

export default function ProductList({ products, onAddToCart }) {
    return (
        <>
            {products.map((p) => (
                <ProductCard
                    key={p.id}
                    {...p}
                    onAddToCart={onAddToCart}
                />
            ))}
        </>
    )
}
