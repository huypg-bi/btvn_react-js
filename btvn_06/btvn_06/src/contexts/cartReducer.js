export const initialState = {
    cart: [],
};

const cartReducer = (state, action) => {
    switch (action.type) {

        case "add_to_cart": {
            const existingItem = state.cart.find(
                (item) => item.id === action.payload.id
            );

            if (existingItem) {
                return {
                    ...state,
                    cart: state.cart.map((item) =>
                        item.id === action.payload.id
                            ? { ...item, quantity: item.quantity + 1 }
                            : item
                    )
                }
            }

            return {
                ...state,
                cart: [...state.cart, { ...action.payload, quantity: 1 }]
            }
        }

        case "increase":

            return {
                ...state,
                cart: state.cart.map((item) =>
                    item.id === action.payload
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                )
            }

        case "decrease":

            return {
                ...state,
                cart: state.cart.map((item) =>
                    item.id === action.payload
                        ? { ...item, quantity: item.quantity - 1 }
                        : item
                )
                    .filter((item) => item.quantity > 0)
            }

        case "remove":

            return {
                ...state,
                cart: state.cart.filter((item) => item.id !== action.payload)
            }

        default:
            return state;
    }
}

export default cartReducer