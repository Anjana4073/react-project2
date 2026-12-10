 import react from 'react';
function Navbar(){
    return (
        <div style={{display:'flex',padding:'12px',justifyContent:'space-between',alignItems:'center'}}>
            <h1>Mercedes</h1>
            <nav style={{display:'flex',padding:'12px',justifyContent:'space-between',alignItems:'center',gap:'15px'}}>
                <a style={{textDecoration:'none',color:'blue'}} href="">Home</a>
                <a style={{textDecoration:'none',color:'blue'}} href="">About</a>
                <a style={{textDecoration:'none',color:'blue'}} href="">Contact</a>
                <a style={{textDecoration:'none',color:'blue'}} href="">Footer</a>
            </nav>
        </div>
    )
}
export default Navbar;