// App.js
import React, { useState } from 'react';
import ProductList from './ProductList';
import './App.css';

function App() {
    const [showProductList, setShowProductList] = useState(true);

    const handleHomeClick = () => {
        setShowProductList(true);
    };

    return (
        <div className="App">
            {showProductList && <ProductList onHomeClick={handleHomeClick} />}
        </div>
    );
}

export default App;