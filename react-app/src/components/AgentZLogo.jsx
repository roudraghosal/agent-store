import React from 'react';

const AgentZLogo = ({ size = 'default', className = '' }) => {
    const sizeClasses = {
        small: 'text-lg',
        default: 'text-2xl',
        large: 'text-3xl',
        xlarge: 'text-4xl'
    };

    return (
        <div className={`flex items-center ${className}`} style={{ fontFamily: 'serif' }}>
            <span className={`font-black text-red-500 ${sizeClasses[size]}`}
                style={{
                    letterSpacing: '-0.02em',
                    fontSize: size === 'small' ? '1.5rem' :
                        size === 'default' ? '2rem' :
                            size === 'large' ? '2.5rem' : '3rem'
                }}>
                AgentZ
            </span>
            <span className={`font-light italic text-white ${sizeClasses[size]} ml-1`}
                style={{
                    fontFamily: 'cursive',
                    fontSize: size === 'small' ? '1.2rem' :
                        size === 'default' ? '1.6rem' :
                            size === 'large' ? '2rem' : '2.4rem',
                    transform: 'skew(-8deg)',
                    marginTop: '0.1rem'
                }}>
                Store
            </span>
        </div>
    );
};

export default AgentZLogo;