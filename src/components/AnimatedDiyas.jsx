
import React from 'react';

const Diya = () => (
    <div style={{
        width: '20px',
        height: '10px',
        backgroundColor: '#ff8c00',
        borderRadius: '50%',
        margin: '5px',
        position: 'relative',
        display: 'inline-block',
    }}>
        <div style={{
            width: '4px',
            height: '12px',
            backgroundColor: '#ffd700',
            borderRadius: '50%',
            position: 'absolute',
            top: '-8px',
            left: '8px',
            animation: 'flicker 1.5s infinite',
        }}></div>
    </div>
);

const AnimatedDiyas = () => {
    const diyas = Array.from({ length: 50 });

    return (
        <div style={{
            marginTop: '3rem',
        }}>
            <style>{`
                @keyframes flicker {
                    0%, 100% { opacity: 1; }
                    50% { opacity: 0.5; }
                }
            `}</style>
            {diyas.map((_, index) => <Diya key={index} />)}
        </div>
    );
};

export default AnimatedDiyas;
