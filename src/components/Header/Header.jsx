
function Header() {
    return (
        <header style={{width:"100%", height:"70px", backgroundColor:"#0B0616", display:"flex", alignItems:"center", padding:"0 20px", boxSizing:"border-box", borderBottom:"1px solid #39245A"}}>
            <div>
                <h1 style={{color:"#A855F7", fontSize:"28px", fontWeight:700, fontFamily:"Inter, sans-serif", margin:0}}>
                    EAura
                </h1>
                <p style={{color:"#A99BBE", fontSize:"11px", margin:"2px 0 0", fontFamily:"Inter, sans-serif"}}>
                    Твоя аура. Твой рейтинг.
                </p>
            </div>
        </header>
    );
}

export default Header;
