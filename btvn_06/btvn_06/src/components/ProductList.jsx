import { Product } from './ProductItem.jsx';
import products from '../data/product.js';

export default function ProductList() {
    return (
        <>
            <h1>ProductList</h1>

            {products.map((product) => (
                <Product products={product} key={product.id} />
            ))}
        </>
    )
}
