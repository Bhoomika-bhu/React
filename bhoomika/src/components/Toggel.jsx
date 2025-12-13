import  { useState } from "react";
import React from "react";

function Toggel(){
    const [show , setShow] = useState(true);
    return(
        <div>
            <button onClick={() => setShow(!show)}>
                {show ? "Hide" : "Show"}Message
        </button>

        {show && <p> Welcome to Sir MVIT</p>}
        </div>
    );
}

export default Toggel;

