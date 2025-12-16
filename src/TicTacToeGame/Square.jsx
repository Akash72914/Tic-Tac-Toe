import React from 'react';

const Square = (props) => {
    return (
        <div 
            onClick = {props.onClick} 
            style={{ 
                border: '1px solid black', 
                width: '100px', 
                height: '100px',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                fontSize: '24px' 
            }} 
            className="square">
            <h5>{props.value}</h5>
        </div>
    );
};

export default Square;