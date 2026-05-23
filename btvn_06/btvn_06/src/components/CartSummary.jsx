import { useContext } from 'react'
import { CartContext } from '../contexts/CartContext';

export default function CartSummary() {
    const { state } = useContext(CartContext);

    const totalItem = state.cart.reduce(
        (total, item) => total + item.quantity,
        0
    )

    const totalPrice = state.cart.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    )

    return (
        <>
            <p>Total Item: {totalItem}</p>
            <p>Total Price: {totalPrice}$</p>
        </>
    )
}
