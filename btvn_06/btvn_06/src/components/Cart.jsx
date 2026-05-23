import { useContext } from 'react'
import { CartContext } from '../contexts/CartContext';
import CartItem from './CartItem';
import CartSummary from './CartSummary';

export default function Cart() {
    const { state } = useContext(CartContext);

    return (
        <>
            <h1>Cart</h1>

            {state.cart.length === 0 ? (
                <p>Cart is empty</p>
            ) : (
                <>
                    {state.cart.map((item) => (
                        <CartItem key={item.id} item={item} />
                    ))}

                    <CartSummary />
                </>
            )
            }
        </>
    )
}
