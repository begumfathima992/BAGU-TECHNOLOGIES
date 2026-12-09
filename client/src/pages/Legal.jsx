import { Link } from "react-router-dom";
import SEO from "../components/SEO.jsx";
import PageHero from "../components/PageHero.jsx";
import { company } from "../data/site.js";

const name = company.legalName;

function PrivacyContent() {
  return <>
    <h2>Who we are</h2>
    <p>{name} is based at {company.address}. We are the data controller for personal information submitted through this website.</p>
    <h2>Information we collect</h2>
    <p>When you use our contact form, we collect the name, email address, optional phone number, service of interest and message you choose to provide. The website score tool runs in your browser and does not send your answers to us.</p>
    <h2>How we use your information</h2>
    <p>We use contact details to respond to enquiries, discuss requested services and keep reasonable business records. We do not sell personal information.</p>
    <h2>Lawful basis and retention</h2>
    <p>We process enquiry information to take steps at your request before entering into a contract and, where appropriate, for our legitimate interests in responding to you and managing our business. We keep enquiries only for as long as needed for those purposes and to meet legal obligations.</p>
    <h2>Sharing and security</h2>
    <p>Information may be processed by the hosting and email providers needed to run this website and reply to you. We take reasonable steps to protect it and do not ask for sensitive personal information in the contact form.</p>
    <h2>Your rights</h2>
    <p>UK data protection law may give you rights to access, correct, erase, restrict or object to certain processing, and to complain to the Information Commissioner’s Office. Contact us using the details on our <Link to="/contact">contact page</Link> to make a request.</p>
    <h2>Cookies and updates</h2>
    <p>This website does not use advertising cookies. See our <Link to="/cookies">cookie policy</Link> for details. We may update this notice when our practices change.</p>
  </>;
}

function CookiesContent() {
  return <>
    <p>This website uses essential browser storage to remember your cookie preference. We do not currently use advertising or analytics cookies.</p>
    <h2>What is stored</h2>
    <p>When you choose “Accept” or “Essential only”, a preference is saved in your browser’s local storage so the notice is not shown again on each visit. This preference is not used to track you across other websites.</p>
    <h2>Managing your choice</h2>
    <p>You can clear this preference using your browser’s site data settings. If we add analytics or other non-essential technologies, we will update this notice and ask for consent where required.</p>
    <h2>Contact</h2>
    <p>For questions about this notice, contact {name} using the details on our <Link to="/contact">contact page</Link>.</p>
  </>;
}

function TermsContent() {
  return <>
    <h2>Using this website</h2>
    <p>You may use this website for lawful purposes. Do not attempt to disrupt its operation, gain unauthorised access or misuse its content.</p>
    <h2>Information and project enquiries</h2>
    <p>Website content is provided for general information and may change. Sending an enquiry does not create a contract. Project scope, fees, delivery dates, intellectual property and support arrangements are agreed in a separate written proposal or contract.</p>
    <h2>Intellectual property</h2>
    <p>Unless stated otherwise, the text, branding and design of this website belong to {name} or are used with permission. Third-party names and logos remain the property of their respective owners.</p>
    <h2>External links</h2>
    <p>Links to third-party websites are provided for convenience. We are not responsible for their content, availability or privacy practices.</p>
    <h2>Liability and governing law</h2>
    <p>Nothing in these terms limits liability where it would be unlawful to do so. These terms are governed by the laws of England and Wales, and the courts of England and Wales have jurisdiction, subject to applicable consumer rights.</p>
    <h2>Contact</h2>
    <p>For questions about these terms, contact {name} using the details on our <Link to="/contact">contact page</Link>.</p>
  </>;
}

const pages = {
  privacy: { title: "Privacy Policy", Content: PrivacyContent },
  cookies: { title: "Cookie Policy", Content: CookiesContent },
  terms: { title: "Terms & Conditions", Content: TermsContent }
};

export default function Legal({ type }) {
  const { title, Content } = pages[type] || pages.terms;
  return (
    <>
      <SEO title={title} description={`${title} for ${name}.`} />
      <PageHero breadcrumbs={[{ label: title }]} eyebrow="Legal" title={title} />
      <section className="section">
        <article className="container prose">
          <span className="updated">Last updated: 9 December 2026</span>
          <Content />
        </article>
      </section>
    </>
  );
}
