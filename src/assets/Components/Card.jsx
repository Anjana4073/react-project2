import React  from "react";
function Card(){
    return(
      <div style={{display:'flex',flexDirection:'column',justifyContent:'space-evenly',alignItems:'center', width:'300px',height:'350px'}}>
        <img src="images.jpg" alt="" style={{width:'150px',height:'200px'}} />
        <h3 style={{textAlign:'center'}}>Mercedes-Benz Black</h3>
        <p style={{textAlign:'center'}}>Experience the Art of Luxury</p>
      </div>
    )
}
export default Card