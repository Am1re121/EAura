function Shop() {
    return (
        <main style={{ minHeight: "100vh", backgroundColor: "#0B0616", padding: "20px", boxSizing: "border-box", fontFamily: "Inter, sans-serif" }}>

            <h2 style={{ color: "#F5F0FF", fontSize: "22px" }}>Магазин</h2>
            <p style={{ color: "#A99BBE", fontSize: "13px" }}>Выбирай своё звание</p>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>

                <div style={{ backgroundColor: "#1A1030", border: "1px solid #39245A", borderRadius: "12px", padding: "16px" }}>
                    <h2>👑</h2>
                    <h3 style={{ color: "#F5F0FF" }}>Босс</h3>
                    <p style={{ color: "#C084FC", fontWeight: 700 }}>10 000 AURA</p>
                </div>

                <div style={{ backgroundColor: "#1A1030", border: "1px solid #39245A", borderRadius: "12px", padding: "16px" }}>
                    <h2>💜</h2>
                    <h3 style={{ color: "#F5F0FF" }}>Авторитет</h3>
                    <p style={{ color: "#C084FC", fontWeight: 700 }}>8 000 AURA</p>
                </div>

                <div style={{ backgroundColor: "#1A1030", border: "1px solid #39245A", borderRadius: "12px", padding: "16px" }}>
                    <h2>⚡</h2>
                    <h3 style={{ color: "#F5F0FF" }}>Пацан</h3>
                    <p style={{ color: "#C084FC", fontWeight: 700 }}>5 000 AURA</p>
                </div>

                <div style={{ backgroundColor: "#1A1030", border: "1px solid #39245A", borderRadius: "12px", padding: "16px" }}>
                    <h2>🔥</h2>
                    <h3 style={{ color: "#F5F0FF" }}>Страх</h3>
                    <p style={{ color: "#C084FC", fontWeight: 700 }}>6 000 AURA</p>
                </div>

                <div style={{ backgroundColor: "#1A1030", border: "1px solid #39245A", borderRadius: "12px", padding: "16px" }}>
                    <h2>💎</h2>
                    <h3 style={{ color: "#F5F0FF" }}>Мастер</h3>
                    <p style={{ color: "#C084FC", fontWeight: 700 }}>4 000 AURA</p>
                </div>

                <div style={{ backgroundColor: "#1A1030", border: "1px solid #39245A", borderRadius: "12px", padding: "16px" }}>
                    <h2>🕶️</h2>
                    <h3 style={{ color: "#F5F0FF" }}>Мафия</h3>
                    <p style={{ color: "#C084FC", fontWeight: 700 }}>7 000 AURA</p>
                </div>

                <div style={{ backgroundColor: "#1A1030", border: "1px solid #39245A", borderRadius: "12px", padding: "16px" }}>
                    <h2>😎</h2>
                    <h3 style={{ color: "#F5F0FF" }}>Босяк</h3>
                    <p style={{ color: "#C084FC", fontWeight: 700 }}>2 000 AURA</p>
                </div>

                <div style={{ backgroundColor: "#1A1030", border: "1px solid #39245A", borderRadius: "12px", padding: "16px" }}>
                    <h2>🦅</h2>
                    <h3 style={{ color: "#F5F0FF" }}>Ғоз</h3>
                    <p style={{ color: "#C084FC", fontWeight: 700 }}>2 500 AURA</p>
                </div>

            </div>
        </main>
    );
}

export default Shop;