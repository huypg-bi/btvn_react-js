export default function ProductCard({
    id,
    name,
    price,
    currency = "VND",
    inStock = true,
    onAddToCart
}) {
    return (
        <>
            <h3>Tên: {name}-{id}</h3>

            <p>Giá: {price}{currency}</p>

            {!inStock && <span>Hết hàng</span>}

            <button disabled={!inStock} onClick={() => onAddToCart(id)}>
                Thêm vào giỏ hàng
            </button>
        </>
    )
}
