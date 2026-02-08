import { useState } from "react";
import { GlobalStyles } from "./GlobalStyles";

function IndexPopup() {
    const [isScrolling, setIsScrolling] = useState(false)
    const [speed, setSpeed] = useState(2)

    const handleToggle = async () => {
        const [tab] = await chrome.tabs.query({ active: true, currentWindow: true })
        if (!tab?.id) return

        if (!isScrolling) {
            chrome.tabs.sendMessage(tab.id, { action: "START_SCROLL", speed: speed })
            setIsScrolling(true)

        }

        else {
            chrome.tabs.sendMessage(tab.id, { action: "STOP_SCROLL" })
            setIsScrolling(false)
        }
    }

    return (
        <>
            <GlobalStyles />
            <div style={styles.container}>
                <header style={styles.header}>
                    <h2 style={styles.title}>Reddit Scroll</h2>
                    <div style={styles.statusBadge(isScrolling)}>
                        {isScrolling ? "Active" : "Idle"}
                    </div>
                </header>

                <div style={styles.controlGroup}>
                    <div style={styles.labelRow}>
                        <span>Scroll Speed</span>
                        <span style={styles.speedValue}>{speed}x</span>
                    </div>
                    <input
                        type="range"
                        min="1"
                        max="10"
                        value={speed}
                        onChange={(e) => setSpeed(parseInt(e.target.value))}
                        style={styles.slider}
                    />
                </div>

                <button onClick={handleToggle} style={styles.button(isScrolling)}>
                    {isScrolling ? "STOP" : "START"}
                </button>
            </div>

        </>

    )


}




const styles = {
    container: {
        padding: "20px",
        width: "220px",

        backgroundColor: "#1A1A1B",
        color: "#D7DADC",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        borderRadius: "8px",
    },


    header: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "20px",
    },


    title: {
        fontSize: "16px",
        margin: 0,
        fontWeight: 600,
    },


    statusBadge: (active: boolean) => ({
        fontSize: "10px",
        padding: "2px 8px",
        borderRadius: "10px",
        backgroundColor: active ? "#46D160" : "#343536",
        color: "white",
        textTransform: "uppercase" as const,
    }),


    controlGroup: {
        marginBottom: "24px",
    },


    labelRow: {
        display: "flex",
        justifyContent: "space-between",
        fontSize: "12px",
        marginBottom: "8px",
        color: "#818384",
    },


    speedValue: {
        color: "#FF4500",
        fontWeight: "bold",
    },
    slider: {
        width: "100%",
        cursor: "pointer",
        accentColor: "#FF4500",
    },


    button: (active: boolean) => ({
        width: "100%",
        padding: "10px",
        borderRadius: "20px",
        border: "none",
        backgroundColor: active ? "#343536" : "#FF4500",
        color: active ? "#D7DADC" : "#1A1A1B",
        fontSize: "14px",
        fontWeight: "bold",
        cursor: "pointer",
        transition: "all 0.2s ease",
    }),
}

export default IndexPopup
