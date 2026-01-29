import React, { useEffect, useState } from 'react';

const Sparkles = () => {
    const [sparkles, setSparkles] = useState([]);

    useEffect(() => {
        // Generate random sparkles
        const generateSparkles = () => {
            const newSparkles = [];
            for (let i = 0; i < 80; i++) {
                newSparkles.push({
                    id: i,
                    left: Math.random() * 100 + '%',
                    animationDuration: Math.random() * 5 + 5 + 's', // Slower: 5-10 seconds
                    animationDelay: Math.random() * 5 + 's',
                    size: Math.random() * 3 + 2 + 'px' // Balanced size: 2-5px
                });
            }
            setSparkles(newSparkles);
        };

        generateSparkles();
    }, []);

    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
            {sparkles.map((sparkle) => (
                <div
                    key={sparkle.id}
                    className="absolute bg-accent rounded-full animate-fall"
                    style={{
                        left: sparkle.left,
                        top: '-10px',
                        width: sparkle.size,
                        height: sparkle.size,
                        animationDuration: sparkle.animationDuration,
                        animationDelay: sparkle.animationDelay,
                        opacity: 0.8
                    }}
                />
            ))}
        </div>
    );
};

export default Sparkles;
