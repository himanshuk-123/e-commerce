import { configureStore } from "@reduxjs/toolkit";
import { productReducer } from "./ProductReducer";
import { errorReducer } from "./errorReducer";
import { cartReducer } from "./cartReducer";
import { authReducer } from "./authReducer";
import { paymentMethodReducer } from "./paymentMethodReducer";
import { adminReducer } from "./adminReducer";
import { orderReducer } from "./orderReducer";
import { sellerReducer } from "./sellerReducer";

const user = localStorage.getItem("auth")
    ? JSON.parse(localStorage.getItem("auth"))
    : null;

const storageKeySuffix = user?.email ? `_${user.email}` : "";

const cartItems = localStorage.getItem(`cartItems${storageKeySuffix}`)
    ? JSON.parse(localStorage.getItem(`cartItems${storageKeySuffix}`))
    : [];

const selectUserCheckoutAddress = localStorage.getItem(`CHECKOUT_ADDRESS${storageKeySuffix}`)
    ? JSON.parse(localStorage.getItem(`CHECKOUT_ADDRESS${storageKeySuffix}`))
    : [];

const initialState = {
    auth: { user: user, selectUserCheckoutAddress },
    carts: { cart: cartItems },
};

export const store = configureStore({
    reducer: {
        products: productReducer,
        errors: errorReducer,
        carts: cartReducer,
        auth: authReducer,
        payment: paymentMethodReducer,
        admin: adminReducer,
        order: orderReducer,
        seller: sellerReducer,
    },
    preloadedState: initialState,
});

export default store;