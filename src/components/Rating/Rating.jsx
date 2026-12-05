import { useState, useEffect } from "react";

function Rating({ students }) {
    const [top5, setTop5] = useState([]);

    useEffect(() => {
        setTop5([...students].sort((a, b) => b.aura - a.aura).slice(0, 5));
    }, [students]);

    return (
        <>
            <main style={{ minHeight: "100vh", backgroundColor: "#0B0616", padding: "20px", boxSizing: "border-box", fontFamily: "Inter, sans-serif" }}>
                <div style={{ border: "1px solid #39245A", borderRadius: "12px", padding: "16px", height: "200px", display: "flex", alignItems: "flex-end", justifyContent: "center", gap: "12px" }}>
                    <div style={{ backgroundColor: "#A78BFA", border: "1px solid #39245A", color: "#F5F0FF", fontSize: "26px", fontWeight: 600, padding: "8px 12px", borderRadius: "8px", height: "70px", width: "100px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        2
                    </div>
                    <div style={{ backgroundColor: "#C084FC", border: "1px solid #39245A", color: "#F5F0FF", fontSize: "26px", fontWeight: 600, padding: "8px 12px", borderRadius: "8px", height: "100px", width: "100px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        1
                    </div>
                    <img src="src/assets/images.png" alt="Rating" style={{ height: "80px", width: "100px", borderRadius: "50%", position: "absolute", top: "16%", left: "51%", transform: "translate(-50%, -50%)" }} />
                    <div style={{ backgroundColor: "#7E57A5", border: "1px solid #39245A", color: "#F5F0FF", fontSize: "26px", fontWeight: 600, padding: "8px 12px", borderRadius: "8px", height: "50px", width: "100px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        3
                    </div>
                </div>

                <h2 style={{ color: "#F5F0FF", fontSize: "22px", marginLeft: "140px", position: "absolute" }}>1 Сезон</h2>

                <div style={{ border: "1px solid #39245A", borderRadius: "12px", padding: "16px", height: "400px", display: "flex", flexDirection: "column", justifyContent: "center", gap: "12px", marginTop: "50px" }}>
                    <div style={{ backgroundColor: "#1A1030", border: "1px solid #39245A", borderRadius: "12px", padding: "14px", display: "flex", alignItems: "center", gap: "12px" }}>
                        <div style={{ backgroundColor: "#C084FC", color: "#F5F0FF", width: "38px", height: "38px", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center" }}>1</div>
                        <div style={{ flex: 1, color: "#F5F0FF" }}>{top5[0]?.full_name || "Имя ученика"}</div>
                        <span style={{ color: "#C084FC" }}>{top5[0]?.aura || 0} AURA</span>
                    </div>

                    <div style={{ backgroundColor: "#1A1030", border: "1px solid #39245A", borderRadius: "12px", padding: "14px", display: "flex", alignItems: "center", gap: "12px" }}>
                        <div style={{ backgroundColor: "#A78BFA", color: "#F5F0FF", width: "38px", height: "38px", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center" }}>2</div>
                        <div style={{ flex: 1, color: "#F5F0FF" }}>{top5[1]?.full_name || "Имя ученика"}</div>
                        <span style={{ color: "#C084FC" }}>{top5[1]?.aura || 0} AURA</span>
                    </div>

                    <div style={{ backgroundColor: "#1A1030", border: "1px solid #39245A", borderRadius: "12px", padding: "14px", display: "flex", alignItems: "center", gap: "12px" }}>
                        <div style={{ backgroundColor: "#7E57A5", color: "#F5F0FF", width: "38px", height: "38px", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center" }}>3</div>
                        <div style={{ flex: 1, color: "#F5F0FF" }}>{top5[2]?.full_name || "Имя ученика"}</div>
                        <span style={{ color: "#C084FC" }}>{top5[2]?.aura || 0} AURA</span>
                    </div>

                    <div style={{ backgroundColor: "#1A1030", border: "1px solid #39245A", borderRadius: "12px", padding: "14px", display: "flex", alignItems: "center", gap: "12px" }}>
                        <div style={{ backgroundColor: "#39245A", color: "#F5F0FF", width: "38px", height: "38px", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center" }}>4</div>
                        <div style={{ flex: 1, color: "#F5F0FF" }}>{top5[3]?.full_name || "Имя ученика"}</div>
                        <span style={{ color: "#C084FC" }}>{top5[3]?.aura || 0} AURA</span>
                    </div>

                    <div style={{ backgroundColor: "#1A1030", border: "1px solid #39245A", borderRadius: "12px", padding: "14px", display: "flex", alignItems: "center", gap: "12px" }}>
                        <div style={{ backgroundColor: "#39245A", color: "#F5F0FF", width: "38px", height: "38px", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center" }}>5</div>
                        <div style={{ flex: 1, color: "#F5F0FF" }}>{top5[4]?.full_name || "Имя ученика"}</div>
                        <span style={{ color: "#C084FC" }}>{top5[4]?.aura || 0} AURA</span>
                    </div>
                </div>

            </main>
        </>
    )


}

export default Rating