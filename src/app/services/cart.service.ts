import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Iproduct } from '../models/iproduct';

export interface CartItem extends Iproduct {
    quantity: number;
}

@Injectable({
    providedIn: 'root'
})
export class CartService {
    private cartItems: CartItem[] = [];
    private cartItemsSubject = new BehaviorSubject<CartItem[]>([]);

    constructor() {
        // Load cart from localStorage on initialization
        const savedCart = localStorage.getItem('cart');
        if (savedCart) {
            this.cartItems = JSON.parse(savedCart);
            this.cartItemsSubject.next(this.cartItems);
        }
    }

    getCartItems() {
        return this.cartItemsSubject.asObservable();
    }

    addToCart(product: Iproduct) {
        const existingItem = this.cartItems.find(item => item.id === product.id);

        if (existingItem) {
            existingItem.quantity++;
        } else {
            this.cartItems.push({ ...product, quantity: 1 });
        }

        this.updateCart();
    }

    removeFromCart(productId: number) {
        this.cartItems = this.cartItems.filter(item => item.id !== productId);
        this.updateCart();
    }

    updateQuantity(productId: number, quantity: number) {
        const item = this.cartItems.find(item => item.id === productId);
        if (item) {
            item.quantity = Math.max(0, quantity);
            if (item.quantity === 0) {
                this.removeFromCart(productId);
            } else {
                this.updateCart();
            }
        }
    }

    clearCart() {
        this.cartItems = [];
        this.updateCart();
    }

    getTotal(): number {
        return this.cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    private updateCart() {
        this.cartItemsSubject.next(this.cartItems);
        localStorage.setItem('cart', JSON.stringify(this.cartItems));
    }
}
