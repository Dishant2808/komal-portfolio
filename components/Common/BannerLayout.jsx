import React from 'react'

const BannerLayout = ({ children }) => {
    return (
        <div className="relative w-full min-h-screen">
            {/* Subtle gradient background overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-Teal/2 to-transparent pointer-events-none"></div>
            
            {/* Content Container */}
            <div className="relative z-10 w-full">
                {children}
            </div>
        </div>
    )
}

export default BannerLayout