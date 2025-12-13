import React from "react";

function Header({setPage}){
    return(
        <Header>
        <nav>
            <a onClick={()=> setPage("home")}>Home</a>
             <a onClick={()=> setPage("about")}>About</a>
              <a onClick={()=> setPage("projects")}>Project</a>
               <a onClick={()=> setPage("contact")}>Contacts</a>
              
        </nav>
        </Header>
    );
}
export default Header;