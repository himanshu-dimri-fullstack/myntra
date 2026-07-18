import React from 'react'

const Card = (data) => {
    return (
        <div className="card">
            <img src={data.src} />
        </div>
    )
}

export default Card