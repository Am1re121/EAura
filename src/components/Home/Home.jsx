
function Home({ students }) {
    

    return (
        <main style={{minHeight:"100vh", backgroundColor:"#0B0616", padding:"20px", boxSizing:"border-box", fontFamily:"Inter, sans-serif"}}>
            <h2 style={{color:"#F5F0FF", fontSize:"22px", marginBottom:"20px"}}>
                {students.length} Участников проэкта 
            </h2>

            <div style={{display:"flex", flexDirection:"column", gap:"12px"}}>
                {students.map((student) => (
                    <div key={student.id} style={{backgroundColor:"#1A1030", border:"1px solid #39245A", borderRadius:"12px", padding:"16px", display:"flex", alignItems:"center", justifyContent:"space-between"}}>
                        <div>
                            <h3 style={{color:"#F5F0FF", fontSize:"16px", margin:"0 0 5px"}}>
                                {student.full_name}
                            </h3>
                            <p style={{color:"#A99BBE", fontSize:"13px", margin:0}}>
                                {student.title}
                            </p>
                        </div>

                        <div style={{textAlign:"right"}}>
                            <h3 style={{color:"#C084FC", fontSize:"20px", margin:0}}>
                                {student.aura}
                            </h3>
                            <span style={{color:"#A99BBE", fontSize:"11px"}}>
                                AURA
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </main>
    );
}

export default Home;
