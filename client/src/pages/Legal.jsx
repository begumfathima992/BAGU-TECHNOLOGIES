import { FadeIn } from "../App.jsx";
import PageHero from "../components/PageHero.jsx";
import SEO from "../components/SEO.jsx";
import { company } from "../data/site.js";

function PrivacyContent() {
  return <>
    <p>This page is a practical starter template for Bagu Technologies Limited and should be reviewed and completed before publication. It is not legal advice.</p>
    <h2>Who we are</h2><p>Bagu Technologies Limited is based at {company.address}. We are the data controller for personal information submitted through this website.</p>
    <h2>Information we collect</h2><p>When you use a contact or website review form, we collect the name, email address, optional phone number, service of interest, business name, website or social handle and message you choose to provide. The website score tool runs in your browser and does not send your answers to us.</p>
    <h2>How we use your information</h2><p>We use contact details to respond to enquiries, discuss requested services and maintain reasonable business records. We do not sell personal information.</p>
    <h2>Lawful basis and retention</h2><p>We process enquiry information to take steps at your request before entering a contract and, where appropriate, for our legitimate interests in responding and managing our business. We retain enquiries only as long as needed for those purposes and applicable legal obligations.</p>
    <h2>Sharing and security</h2><p>Information may be processed by the hosting and email providers needed to operate this website and reply to you. We take reasonable steps to protect it and do not request sensitive personal information in the contact form.</p>
    <h2>Your rights</h2><p>UK data protection law may give you rights to access, correct, erase, restrict or object to certain processing, and to complain to the Information Commissioner’s Office. Contact us using the details published on this website to make a request.</p>
    <h2>Cookies and updates</h2><p>This starter website does not intentionally use advertising cookies. Update this notice if analytics, embedded services or other tracking technologies are enabled. We may update this notice when our practices change.</p>
  </>;
}

function CookiesContent() {
  return <>
    <p>This website uses essential browser storage to remember your cookie preference. We do not currently use advertising cookies or analytics cookies.</p>
    <h2>What is stored</h2><p>If you choose “Accept all” or “Essential only”, a preference is saved in your browser’s local storage so this notice does not need to be shown again on each visit. This preference is not used to track you across other websites.</p>
    <h2>Managing your choice</h2><p>You can clear this preference using your browser’s site data or storage controls. If we add analytics, advertising or other non-essential technologies, we will update this notice and request consent where required.</p>
    <h2>Contact</h2><p>For questions about this notice, contact Bagu Technologies Limited using the details on our <a href="/contact">contact page</a>.</p>
  </>;
}

function TermsContent() {
  return <>
    <p>These website terms are a general starter template and should be reviewed before publication. They do not replace a signed service agreement or legal advice.</p>
    <h2>Using this website</h2><p>You may use this website for lawful purposes. Do not attempt to disrupt its operation, gain unauthorised access or misuse its content.</p>
    <h2>Information and project enquiries</h2><p>Website content is provided for general information and may change. Sending an enquiry does not create a contract. Project scope, fees, delivery dates, intellectual property and support arrangements should be agreed in a separate written proposal or contract.</p>
    <h2>Intellectual property</h2><p>Unless stated otherwise, website text, branding and design belong to Bagu Technologies Limited or are used with permission. Third-party names and marks remain the property of their respective owners.</p>
    <h2>External links</h2><p>Links to third-party websites are provided for convenience. We are not responsible for their content, availability or privacy practices.</p>
    <h2>Liability and governing law</h2><p>Nothing in these terms limits liability where it would be unlawful to do so. These terms are governed by the laws of England and Wales, and the courts of England and Wales have jurisdiction, subject to applicable consumer rights.</p>
    <h2>Contact</h2><p>For questions about these terms, contact Bagu Technologies Limited using the contact details on this website.</p>
  </>;
}

export default function Legal({ type }) {
  const privacy = type === "privacy";
  const cookies = type === "cookies";
  const title = privacy ? "Privacy Policy" : cookies ? "Cookie Policy" : "Terms & Conditions";
  return <>
    <SEO title={title} description={`${title} for Bagu Technologies Limited.`} />
    <PageHero eyebrow="Legal information" title={title} text="Straightforward information about using our website and contacting our team." />
    <section className="legal-section section-pad"><div className="container legal-container"><FadeIn><article className="legal-copy"><span className="legal-updated">Last reviewed: 30 November 2026</span>{privacy ? <PrivacyContent /> : cookies ? <CookiesContent /> : <TermsContent />}</article></FadeIn></div></section>
  </>;
}
