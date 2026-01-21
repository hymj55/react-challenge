import React, { useState } from 'react'

function Counter({value}) {
    
    const [count, setCount] = useState(value)   //default값을 parent(App.jsx)로부터 props로 받음

    const incrementBtn = () => {
        setCount(count + 1)
    }

    const decrementBtn = () => {
        setCount(count - 1)
    }
    
    return (
        <>
            <h2>Counter</h2>
            <div className="counter-card">
            <h3>{count}</h3>
            <button onClick={incrementBtn}>Increase</button>
            <button onClick={decrementBtn}>Decrease</button>
            </div>
        </>
    );
}

export default Counter
