import { useEffect, useState } from 'react'
import { loadAnalytics } from '../utils/analytics'

const KEY = 'cookie-consent'

export default function CookieBanner() {
    const [show, setShow] = useState(() => !localStorage.getItem(KEY))

    const choose = (value) => {
        localStorage.setItem(KEY, value)
        setShow(false)
        if (value === 'accepted') loadAnalytics()
    }

    // pehle Accept kar chuke visitor ke liye
    useEffect(() => {
        if (localStorage.getItem(KEY) === 'accepted') loadAnalytics()
    }, [])

    if (!show) return null

    return (
        <div className="fixed inset-x-4 bottom-4 z-[9999] mx-auto max-w-3xl rounded-2xl bg-[#ecebe4] p-5 shadow-2xl md:flex md:items-center md:gap-6">
            <p className="text-sm text-gray-700">
                We use cookies to improve your experience and understand our traffic.
            </p>
            <div className="mt-4 flex shrink-0 gap-3 md:mt-0">
                <button
                    onClick={() => choose('rejected')}
                    className="rounded-full border border-[#213a28] px-5 py-2 text-sm font-medium text-[#213a28]"
                >
                    Reject All
                </button>
                <button
                    onClick={() => choose('accepted')}
                    className="rounded-full bg-[#213a28] px-5 py-2 text-sm font-medium text-white"
                >
                    Accept All
                </button>
            </div>
        </div>
    )
}