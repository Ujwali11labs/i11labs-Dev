import Contact from '../../components/contact-content/page';

// ✅ Force static export
export const dynamic = "force-static";

export const metadata = {
    title: "Contact Us - Get in Touch with i11Labs",
    description: "Reach out to i11Labs for inquiries, partnerships, or support. Our team is here to help you with all your technology needs and questions.",
    ogTitle: "Contact Us - Get in Touch with i11Labs",
    url: "https://i11labs.com/contact",
    ogDescription: "Reach out to i11Labs for inquiries, partnerships, or support. Our team is here to help you with all your technology needs and questions.",
    ogUrl: "https://i11labs.com/contact",
    ogType: "website",
    ogLocale: "en_US",
};

export default function contact() {
    return <Contact />;
}