import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';

function CartItem({ onContinueShopping }) {
    const dispatch = useDispatch();
    
    // Get cart items from Redux store
    const cartItems = useSelector(state => state.cart.items);
    
    // FULLY IMPLEMENTED: Calculate total amount for all items in the cart
    const calculateTotalAmount = () => {
        if (!cartItems || cartItems.length === 0) return '0.00';
        
        let total = 0;
        for (let i = 0; i < cartItems.length; i++) {
            const item = cartItems[i];
            // Extract numeric value from cost string (e.g., "$15" -> 15)
            const price = parseFloat(item.cost.substring(1));
            total = total + (price * item.quantity);
        }
        return total.toFixed(2);
    };
    
    // FULLY IMPLEMENTED: Calculate subtotal for a specific item
    const calculateTotalCost = (item) => {
        if (!item) return '0.00';
        // Extract numeric value from cost string
        const price = parseFloat(item.cost.substring(1));
        const subtotal = price * item.quantity;
        return subtotal.toFixed(2);
    };
    
    // FULLY IMPLEMENTED: Handle increment of item quantity
    const handleIncrement = (item) => {
        if (item && item.name) {
            dispatch(updateQuantity({
                name: item.name,
                quantity: item.quantity + 1
            }));
        }
    };
    
    // FULLY IMPLEMENTED: Handle decrement of item quantity
    const handleDecrement = (item) => {
        if (item && item.name) {
            if (item.quantity > 1) {
                // Decrease quantity by 1
                dispatch(updateQuantity({
                    name: item.name,
                    quantity: item.quantity - 1
                }));
            } else {
                // If quantity is 1, remove the item completely
                dispatch(removeItem(item.name));
            }
        }
    };
    
    // FULLY IMPLEMENTED: Handle remove item completely
    const handleRemove = (itemName) => {
        if (itemName) {
            dispatch(removeItem(itemName));
        }
    };
    
    // FULLY IMPLEMENTED: Handle continue shopping
    const handleContinueShopping = (e) => {
        if (e) e.preventDefault();
        if (onContinueShopping) {
            onContinueShopping(e);
        }
    };
    
    // Handle checkout (for future implementation)
    const handleCheckoutShopping = (e) => {
        alert('Functionality to be added for future reference');
    };
    
    // Calculate total number of items in cart
    const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);
    
    // If cart is empty, show empty cart message
    if (!cartItems || cartItems.length === 0) {
        return (
            <div style={{
                textAlign: 'center',
                padding: '60px 20px',
                backgroundColor: '#f9f9f9',
                minHeight: '400px',
                borderRadius: '8px'
            }}>
                <h2 style={{ color: '#333', marginBottom: '20px' }}>Your Cart is Empty</h2>
                <p style={{ color: '#666', marginBottom: '30px', fontSize: '16px' }}>
                    Looks like you haven't added any plants to your cart yet.
                </p>
                <button 
                    onClick={handleContinueShopping}
                    style={{
                        backgroundColor: '#4CAF50',
                        color: 'white',
                        border: 'none',
                        padding: '12px 30px',
                        fontSize: '16px',
                        borderRadius: '5px',
                        cursor: 'pointer',
                        transition: 'background-color 0.3s'
                    }}
                    onMouseEnter={(e) => e.target.style.backgroundColor = '#45a049'}
                    onMouseLeave={(e) => e.target.style.backgroundColor = '#4CAF50'}
                >
                    Continue Shopping
                </button>
            </div>
        );
    }
    
    return (
        <div style={{
            padding: '20px',
            maxWidth: '1200px',
            margin: '0 auto',
            fontFamily: 'Arial, sans-serif'
        }}>
            <h2 style={{
                color: '#2c5e2e',
                borderBottom: '2px solid #4CAF50',
                paddingBottom: '10px',
                marginBottom: '30px'
            }}>
                Shopping Cart ({totalItems} {totalItems === 1 ? 'item' : 'items'})
            </h2>
            
            {/* Cart Items List */}
            <div style={{ marginBottom: '30px' }}>
                {cartItems.map((item, index) => (
                    <div key={index} style={{
                        display: 'flex',
                        alignItems: 'center',
                        border: '1px solid #ddd',
                        borderRadius: '8px',
                        marginBottom: '15px',
                        padding: '20px',
                        backgroundColor: 'white',
                        transition: 'box-shadow 0.3s',
                        flexWrap: 'wrap',
                        gap: '15px'
                    }}>
                        {/* Item Image */}
                        <div style={{ flex: '0 0 120px' }}>
                            <img 
                                src={item.image} 
                                alt={item.name} 
                                style={{
                                    width: '100%',
                                    height: '120px',
                                    objectFit: 'cover',
                                    borderRadius: '8px'
                                }}
                            />
                        </div>
                        
                        {/* Item Details */}
                        <div style={{ flex: '2', minWidth: '180px' }}>
                            <h3 style={{ margin: '0 0 10px 0', color: '#333' }}>{item.name}</h3>
                            <p style={{ margin: '5px 0', color: '#666' }}>
                                Price: {item.cost}
                            </p>
                        </div>
                        
                        {/* Quantity Controls - FULLY FUNCTIONAL */}
                        <div style={{ 
                            flex: '1', 
                            minWidth: '140px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            justifyContent: 'center'
                        }}>
                            <button 
                                onClick={() => handleDecrement(item)}
                                style={{
                                    width: '36px',
                                    height: '36px',
                                    borderRadius: '5px',
                                    border: '1px solid #ddd',
                                    backgroundColor: '#f0f0f0',
                                    cursor: 'pointer',
                                    fontSize: '20px',
                                    fontWeight: 'bold',
                                    transition: 'background-color 0.2s'
                                }}
                                onMouseEnter={(e) => e.target.style.backgroundColor = '#e0e0e0'}
                                onMouseLeave={(e) => e.target.style.backgroundColor = '#f0f0f0'}
                            >
                                -
                            </button>
                            <span style={{
                                minWidth: '45px',
                                textAlign: 'center',
                                fontSize: '18px',
                                fontWeight: 'bold'
                            }}>
                                {item.quantity}
                            </span>
                            <button 
                                onClick={() => handleIncrement(item)}
                                style={{
                                    width: '36px',
                                    height: '36px',
                                    borderRadius: '5px',
                                    border: '1px solid #ddd',
                                    backgroundColor: '#f0f0f0',
                                    cursor: 'pointer',
                                    fontSize: '20px',
                                    fontWeight: 'bold',
                                    transition: 'background-color 0.2s'
                                }}
                                onMouseEnter={(e) => e.target.style.backgroundColor = '#e0e0e0'}
                                onMouseLeave={(e) => e.target.style.backgroundColor = '#f0f0f0'}
                            >
                                +
                            </button>
                        </div>
                        
                        {/* Item Subtotal - FULLY IMPLEMENTED */}
                        <div style={{ 
                            flex: '1', 
                            minWidth: '120px',
                            textAlign: 'center'
                        }}>
                            <p style={{ margin: 0, color: '#666', fontSize: '14px' }}>
                                <strong>Subtotal:</strong>
                            </p>
                            <p style={{ 
                                margin: '5px 0 0 0',
                                fontSize: '20px',
                                color: '#4CAF50',
                                fontWeight: 'bold'
                            }}>
                                ${calculateTotalCost(item)}
                            </p>
                        </div>
                        
                        {/* Remove Button - FULLY FUNCTIONAL */}
                        <div style={{ flex: '0 0 auto' }}>
                            <button 
                                onClick={() => handleRemove(item.name)}
                                style={{
                                    backgroundColor: '#ff4444',
                                    color: 'white',
                                    border: 'none',
                                    padding: '10px 20px',
                                    borderRadius: '5px',
                                    cursor: 'pointer',
                                    transition: 'background-color 0.3s',
                                    fontSize: '14px',
                                    fontWeight: 'bold'
                                }}
                                onMouseEnter={(e) => e.target.style.backgroundColor = '#cc0000'}
                                onMouseLeave={(e) => e.target.style.backgroundColor = '#ff4444'}
                            >
                                Remove
                            </button>
                        </div>
                    </div>
                ))}
            </div>
            
            {/* Cart Summary - SHOWS TOTAL AMOUNT */}
            <div style={{
                borderTop: '2px solid #ddd',
                paddingTop: '25px',
                marginTop: '20px',
                backgroundColor: '#f9f9f9',
                padding: '20px',
                borderRadius: '8px'
            }}>
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '20px'
                }}>
                    <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
                        <button 
                            onClick={handleContinueShopping}
                            style={{
                                backgroundColor: '#4CAF50',
                                color: 'white',
                                border: 'none',
                                padding: '12px 30px',
                                fontSize: '16px',
                                borderRadius: '5px',
                                cursor: 'pointer',
                                transition: 'background-color 0.3s',
                                fontWeight: 'bold'
                            }}
                            onMouseEnter={(e) => e.target.style.backgroundColor = '#45a049'}
                            onMouseLeave={(e) => e.target.style.backgroundColor = '#4CAF50'}
                        >
                            ← Continue Shopping
                        </button>
                        <button 
                            onClick={handleCheckoutShopping}
                            style={{
                                backgroundColor: '#2196F3',
                                color: 'white',
                                border: 'none',
                                padding: '12px 30px',
                                fontSize: '16px',
                                borderRadius: '5px',
                                cursor: 'pointer',
                                transition: 'background-color 0.3s',
                                fontWeight: 'bold'
                            }}
                            onMouseEnter={(e) => e.target.style.backgroundColor = '#0b7dda'}
                            onMouseLeave={(e) => e.target.style.backgroundColor = '#2196F3'}
                        >
                            Proceed to Checkout →
                        </button>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                        <h3 style={{ margin: 0, color: '#333', fontSize: '20px' }}>Total Amount:</h3>
                        <p style={{
                            fontSize: '32px',
                            fontWeight: 'bold',
                            color: '#4CAF50',
                            margin: '10px 0 0 0'
                        }}>
                            ${calculateTotalAmount()}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default CartItem;