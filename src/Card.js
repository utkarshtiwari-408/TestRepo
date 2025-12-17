import React from 'react';
function Card({ userId, id, title, completed }) {
    return (
        <div
            style={{
                width: '95%',
                // minHeight: '10px',
                border: '1px solid blue',
                padding: '10px',
                marginBottom: '10px',
                background: 'white'
            }}
            >
            <p>UserId: {userId} Id: {id}
            Title: {title}
            Completed: {completed.toString()}</p>
        </div>
    );
}

export default Card;
