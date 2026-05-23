import { useContext } from "react";
import { CartContext } from "../contexts/CartContext";

export default function CartItem({item}) {
    const {dispatch} = useContext(CartContext)

    return (
        <>
            <p>{item.name} - {item.price} x {item.quantity}</p>

            <button onClick={() => 
                dispatch({
                    type: "increase",
                    payload: item.id
                })
            }>
                +
            </button>

            <button onClick={() => 
                dispatch({
                    type: "decrease",
                    payload: item.id
                })
            }
            disabled={item.quantity === 1}
            >
                -
            </button>

            <button onClick={() => 
                dispatch({
                    type: "remove",
                    payload: item.id,
                })
            }>
                Remove
            </button>
        </>
    )
}
