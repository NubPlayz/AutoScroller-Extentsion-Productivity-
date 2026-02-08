import type { PlasmoCSConfig } from "plasmo"

export const config: PlasmoCSConfig = {
    matches: ["https://www.reddit.com/*", "https://old.reddit.com/*", "https://new.reddit.com/*"]

}

let scrollInterval: ReturnType<typeof setInterval> | null = null
let enabled = false

chrome.runtime.onMessage.addListener((message) => {
    if (!message || typeof message !== 'object') return

    if (message.action === "START_SCROLL") {
        startScrolling(message.speed)
    }

    if (message.action === "STOP_SCROLL") {
        stopScrolling()
    }



})

function startScrolling(speed: number) {
    if (enabled) return
    enabled = true

    scrollInterval = setInterval(() => {
        window.scrollBy(0, speed)

    }, 16)
}

function stopScrolling() {
    enabled = false

    if (scrollInterval) {
        clearInterval(scrollInterval)
        scrollInterval = null
    }
}