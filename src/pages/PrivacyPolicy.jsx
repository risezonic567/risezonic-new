const serif = "font-['Newsreader',Georgia,serif] font-semibold text-[#173d2b]";

const sections = [
  {
    title: "Information We Collect",
    text: [
      "The different kinds of information that we gather include personal information, which we use in order to deliver our services and enhance our services to you, communicate with you, and further conduct our business in an efficient manner. One can divide this information as follows:",
    ],
    subs: [
      {
        title: "Information You Provide at Your Own Choosing:",
        intro: "These are the data you directly provided to us when using our services and web-site.",
        items: [
          ["Contact Information", "Name, email, phone number, company name, and job title via forms (Contact Us, Request a Quote, etc.)."],
          ["Communication Data", "When you communicate with us by email, phone, live chat, social media, we may store the record of those communications, together with any other contact or other information you provide."],
          ["Account Information", "In case we provide client services-portals or dashboards, we may obtain user names, passwords, and other sensitive data necessary to gain access to secure pages of our platforms."],
          ["Service-Related Information", "In case of availing of any digital marketing services by our Company on your behalf, then you can share details relating to your business and marketing purposes, including information about your target audience, products/services, web-analytics, CRM data and advertising accounts, etc., consequently. We are storing such client specific data in a highly clinical manner and are managing it based on particular service agreement."],
          ["Webinar Information", "In case you sign up to our webinars, events, or workshops, we may process your name, email, company, and other registration information."],
        ],
      },
      {
        title: "Information Automatically Collected (using Cookies and other Tracking Technologies):",
        intro: "Some of the information is automatically gathered by the cookies, web beacons, and other tracking technologies when you visit our site. This will enable us to know how users are using our site, and hence it will enable us to understand how we can improve the user experience of our marketing to users.",
        items: [
          ["Device Information", "IP address, the type, and version of browsers, operating system, the type of device, resolution of the screen."],
          ["Usage Data", "Pages visited, length in viewing a page, link followed upon, Referring URL, visited date and time, navigating patterns."],
          ["Location Data", "Your location depending on the approximate geographical position using your IP address."],
        ],
      },
      {
        title: "Third-Party Source Information:",
        intro: "Third parties may provide us with information about you and such information may include:",
        items: [
          ["Social Media Platforms", "In case you communicate with us through the social media accounts, we might obtain information (e.g. information on the public profile) according to your privacy settings on those accounts."],
          ["Service Providers & Business Partners", "We might have business partners and service providers such as analytics providers, advertising networks, and they provide us with information that allows us to improve our services or perform marketing activities."],
          ["Public Sources", "We can gather information in publicly available sources to aid in the verification or revisions of information that we already possess."],
        ],
      },
    ],
  },
  {
    title: "The Way We Use your Information",
    text: ["We aggregate our information and use it in different ways, mostly to provide our service, to enhance user experience, to communicate effectively and to conduct our business:"],
  },
  {
    title: "The way We Disclose Your Information",
    text: ["Risezonic is responsible for maintaining your personal information as a secret. Your personal information is not sold or leased by us to third parties. There are the following situations under which we could share your information:"],
  },
  {
    title: "Tracking Technologies and Cookies",
    text: ["As noted in 1.2 we employ cookies and other tracking technology to monitor usage of our web site and retain some information."],
    items: [
      ["Cookies", "are tiny files stored in your computer. They enable us to know your tastes, your way of interacting with our site and show advertisements corresponding to your interests."],
      ["Web Beacons", "Web pages or email may contain a small graphic image called a Web Beacon which enables us to determine whether a page has been seen or an email has been opened."],
    ],
    after: ["You can either decline or consent to cookies. Your web browser might automatically accept cookies but you can usually change your browser setting and refute cookies at the same time. This however, can deprive you of making full use of the site."],
  },
  {
    title: "Data Security",
    text: [
      "Risezonic uses a mix of physical, technical and administrative controls that are supposed to guard against such unauthorized accesses, use, alteration and disclosures of the information we gather. These will be encryptions, firewall, secure server environment, access controls, and frequent security audits, among others.",
      "Even though we do our very best to safeguard your personal data using commercially accepted measures, neither information transfer over the Internet nor electronic storage methods is 100 percent secure. As such we cannot assure its total security.",
    ],
  },
];

const List = ({ items }) => (
  <ul className="mt-3 list-disc space-y-2 pl-5">
    {items.map(([label, body]) => (
      <li key={label}>
        <strong className="font-semibold text-gray-900">{label}:</strong> {body}
      </li>
    ))}
  </ul>
);

export default function PrivacyPolicy() {
  return (
   <div className="min-h-screen bg-[#f8f7f0] text-gray-800 pt-24">
      <main className="mx-auto max-w-5xl px-4 py-10">
        <div className="mx-auto max-w-3xl space-y-3 text-center leading-relaxed">
          <h1 className={`${serif} text-4xl md:text-5xl`}>Privacy Policy for Risezonic</h1>
          <p>
            Welcome to <strong>Risezonic!</strong> We are an online marketing company dedicated to helping businesses thrive in the digital world. Your privacy is important to us, and we are committed to protecting your personal information.
          </p>
          <p>
            This Privacy Policy explains how Risezonic ("we," "us," or "our") collects, uses, shares, and safeguards your information when you visit our website (www.risezonic.com) or use our services or communicate with us. By using or visiting our website, using our services, you accept that you have read, understood and are ready to accept the conditions of the Privacy Policy.
          </p>
          <p className="font-medium text-gray-900">Do not use our services or our site in case you disagree with it.</p>
        </div>

        <div className="mt-8 space-y-7 rounded-2xl border border-gray-200 p-5 text-[15px] leading-relaxed md:p-7">
          {sections.map((s, i) => (
            <section key={s.title}>
              <h2 className={`${serif} flex gap-3 text-2xl`}>
                <span>{i + 1}.</span>{s.title}
              </h2>
              <div className="mt-2 md:pl-8">
                {s.text.map((t) => <p key={t} className="mb-2">{t}</p>)}
                {s.items && <List items={s.items} />}
                {s.after?.map((t) => <p key={t} className="mt-3">{t}</p>)}
              </div>
              {s.subs?.map((sub, j) => (
                <div key={sub.title} className="mt-5">
                  <h3 className={`${serif} flex gap-3 text-lg`}>
                    <span>{i + 1}.{j + 1}.</span>{sub.title}
                  </h3>
                  <div className="mt-1 md:pl-9">
                    <p>{sub.intro}</p>
                    <List items={sub.items} />
                  </div>
                </div>
              ))}
            </section>
          ))}
        </div>
      </main>
    </div>
  );
}