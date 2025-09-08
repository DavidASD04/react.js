import React from 'react';

const ItemListContainer = ({ greeting }) => {
    return (
        <div className="item-list-container">
            <h1 className="greeting-message">{greeting}</h1>
            <div className="container-content">
                <p>Aquí se mostrará el catálogo de productos próximamente...</p>
            </div>
        </div>
    );
};

export default ItemListContainer;
