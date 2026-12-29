
import React, { useState } from "react";

const MyButton = () => {
    const [counter, useCounter] = useState(0);

    const handleClick = () => {
        useCounter(counter + 1);
    };
    const add = () =>{
        useCounter(counter+1);
    }
    const sub = () =>{
        if(counter<=0){
            return;
        }
        useCounter(counter-1);
    }
    return (
        <>
            <button
                style={{
                    height: "50px",
                    width: "150px",
                    padding: "0 20px",
                    fontSize: "18px",
                    fontWeight: "600",
                    color: "#ffffff",
                    backgroundColor: "#2563eb",
                    border: "none",
                    borderRadius: "10px",
                    cursor: "pointer",
                    boxShadow: "0 4px 6px rgba(0, 0, 0, 0.15)",
                    transition: "all 0.3s ease"
                    
                }}
                onClick={handleClick}
            >
                Clicked {counter}
            </button>
            <button style = {{height:"50px", width:"50px"}} onClick={()=>useCounter(counter+1)}>+</button>
            <button style = {{height:"50px", width:"50px"}} onClick={sub}>-</button>
        </>

    );
};

export default MyButton;
