const serif = "font-['Newsreader',Georgia,serif] font-semibold text-[#173d2b]";
const site = "https://www.risezonic.com";
const email = "info@risezonic.com";

const sections = [
    {
        title: "About Us",
        details: [
            ["Company Name", "RISEZONIC"],
            ["Website", site, site],
            ["Email", email, `mailto:${email}`],
        ],
        after: "RISEZONIC is a Digital Marketing Agency offering SEO, Google Ads, Social Media Marketing, Website Development, Branding, Content Marketing, Local SEO, and Performance Marketing services.",
    },
    { title: "Acceptance of Terms", text: "By accessing our website or purchasing our services, you confirm that you have read, understood, and agreed to these Terms & Conditions." },
    { title: "Our Services", items: ["Search Engine Optimization (SEO)", "Google Ads (PPC)", "Meta Ads (Facebook & Instagram)", "Social Media Marketing", "Website Design & Development", "Content Marketing", "Graphic Designing & Branding", "Email Marketing", "Local SEO"] },
    { title: "Client Responsibilities", items: ["Provide accurate business information.", "Share required content, images, and login credentials.", "Review and approve work within the agreed timeframe.", "Make payments according to the agreed schedule."] },
    { title: "Payments", items: ["Projects may require an advance payment.", "Invoices must be paid within the agreed due date.", "Late payments may delay or suspend services.", "Prices are subject to applicable taxes where required."] },
    { title: "Project Delivery", text: "Project timelines depend on project requirements, client response time, and the availability of required resources. Delays caused by the client may affect the delivery schedule." },
    { title: "Revisions", text: "We provide revisions as agreed in the project scope. Additional revisions or changes beyond the original scope may incur additional charges." },
    { title: "Marketing Results Disclaimer", text: "Digital marketing results vary depending on industry competition, search engine algorithm updates, advertising platform policies, market trends, and customer behavior. Therefore, RISEZONIC does not guarantee specific rankings, leads, conversions, or sales." },
    { title: "Intellectual Property", text: "Upon full payment, ownership of the final approved deliverables will be transferred to the client unless otherwise agreed. RISEZONIC reserves the right to showcase completed work in its portfolio unless restricted by a written agreement." },
    { title: "Confidentiality", text: "We respect the confidentiality of our clients and will not disclose confidential business information without prior consent unless required by law." },
    { title: "Limitation of Liability", items: ["Search engine algorithm updates.", "Google or Meta advertising policy changes.", "Website downtime caused by third-party hosting providers.", "Business losses or indirect damages.", "Third-party software or platform failures."] },
    { title: "Third-Party Services", text: "Our services may integrate with third-party platforms such as Google, Meta, WordPress, Shopify, and other software providers. Their respective terms and policies also apply." },
    { title: "Termination", text: "Either party may terminate the agreement by providing written notice. Outstanding payments for completed work remain payable." },
    { title: "Changes to Terms", text: "RISEZONIC reserves the right to modify these Terms & Conditions at any time. Updated versions will be posted on this page." },
    {
        title: "Contact Us",
        text: "RISEZONIC",
        details: [
            ["Website", "www.risezonic.com", site],
            ["Email", email, `mailto:${email}`],
        ],
    },
];

export default function TermsAndConditions() {
    return (
        <div className="min-h-screen bg-[#f8f7f0] pt-24 text-gray-800">
            <main className="mx-auto max-w-5xl px-4 py-10">
                <div className="mx-auto max-w-3xl space-y-3 text-center leading-relaxed">
                    <h1 className={`${serif} text-4xl md:text-5xl`}>Terms & Conditions</h1>
                    <p>
                        Welcome to <strong>RISEZONIC</strong>. By accessing and using our website ({site}), you agree to comply with these Terms & Conditions. If you do not agree with these terms, please discontinue the use of our website and services.
                    </p>
                </div>

                <div className="mt-8 space-y-7 rounded-2xl border border-gray-200 p-5 text-[15px] leading-relaxed md:p-7">
                    {sections.map((s, i) => (
                        <section key={s.title}>
                            <h2 className={`${serif} flex gap-3 text-2xl`}>
                                <span>{i + 1}.</span>{s.title}
                            </h2>
                            <div className="mt-2 space-y-2 md:pl-8">
                                {s.text && <p>{s.text}</p>}
                                {s.details?.map(([label, value, href]) => (
                                    <p key={label}>
                                        <strong>{label}:</strong>{" "}
                                        {href ? <a href={href} className="break-all underline">{value}</a> : value}
                                    </p>
                                ))}
                                {s.after && <p>{s.after}</p>}
                                {s.items && (
                                    <ul className="list-disc space-y-1 pl-5">
                                        {s.items.map((item) => <li key={item}>{item}</li>)}
                                    </ul>
                                )}
                            </div>
                        </section>
                    ))}
                </div>
            </main>
        </div>
    );
}