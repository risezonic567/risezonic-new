const GA_ID = 'G-XXXXXXX' // apni ID

export function loadAnalytics() {
    if (window.location.hostname === 'localhost') return
    if (window.gtag) return // dobara load na ho

    const script = document.createElement('script')
    script.async = true
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`
    document.head.appendChild(script)

    window.dataLayer = window.dataLayer || []
    window.gtag = function () {
        window.dataLayer.push(arguments)
    }
    window.gtag('js', new Date())
    window.gtag('config', GA_ID)
}