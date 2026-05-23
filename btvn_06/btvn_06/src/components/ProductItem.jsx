import { useContext } from "react";
import { CartContext } from "../contexts/CartContext";

export const Product = ({ products }) => {
    const { dispatch } = useContext(CartContext);

    return (
        <>
            <p>{products.name}</p>
            <p>{products.price}</p>
            <button
                onClick={() =>
                    dispatch({
                        type: "add_to_cart",
                        payload: products,
                    })
                }
            >
                Add to cart
            </button>
        </>
    )
}