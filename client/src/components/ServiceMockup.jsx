import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, Globe2, LayoutDashboard, Smartphone, Sparkles } from "lucide-react";

const icons = { browser: Globe2, phone: Smartphone, social: Sparkles, software: LayoutDashboard };

function BrowserMockup() {
  return <div className="mockup-window browser-mockup" aria-label="Illustration of a business website in a browser window">
    <div className="browser-chrome"><span /><span /><span /><div>yourbusiness.co.uk</div></div>
    <div className="browser-page">
      <div className="browser-nav"><strong>YOUR BRAND</strong><span>Services&nbsp;&nbsp; About&nbsp;&nbsp; Contact</span><b>Get started</b></div>
      <div className="browser-hero"><span>MADE FOR YOUR NEXT STEP</span><strong>Grow your business<br />with confidence.</strong><p>A clear offer. A thoughtful experience. A better way forward.</p><b>Talk to our team <ArrowUpRight size={12} /></b></div>
      <div className="browser-cards"><i /><i /><i /></div>
    </div>
  </div>;
}

function PhoneMockup() {
  return <div className="phone-mockup" aria-label="Illustration of a mobile booking application">
    <div className="phone-speaker" />
    <div className="phone-screen">
      <div className="phone-status"><span>9:41</span><span>● ● ▰</span></div>
      <div className="phone-brand">BAGU <span>•••</span></div>
      <div className="phone-greeting"><small>YOUR NEXT VISIT</small><strong>Book something<br />good for you.</strong></div>
      <div className="phone-image-block"><span>YOUR EXPERIENCE</span></div>
      <div className="phone-row"><b>Choose a time</b><span>›</span></div>
      <div className="phone-action">Explore availability</div>
      <div className="phone-nav"><span>⌂</span><span>♡</span><span>◷</span><span>○</span></div>
    </div>
  </div>;
}

function SocialMockup() {
  return <div className="social-mockup" aria-label="Illustration of a consistent social media content grid">
    <div className="social-profile"><div className="social-avatar">B</div><div><strong>yourbusiness</strong><span>Thoughtful work. Shared often.</span></div><b>Follow</b></div>
    <div className="social-grid">
      <div className="social-tile social-tile-purple"><small>MEET THE TEAM</small><strong>People<br />make the<br />difference.</strong></div>
      <div className="social-tile social-tile-photo"><span>✦</span></div>
      <div className="social-tile social-tile-lilac"><small>THIS WEEK</small><strong>Something<br />new is here.</strong></div>
      <div className="social-tile social-tile-photo social-tile-second"><span>◌</span></div>
      <div className="social-tile social-tile-cream"><small>CLIENT NOTE</small><strong>“They made<br />it simple.”</strong></div>
      <div className="social-tile social-tile-purple social-tile-last"><small>LET’S TALK</small><strong>We’re here<br />to help.</strong></div>
    </div>
  </div>;
}

function SoftwareMockup() {
  return <div className="mockup-window software-mockup" aria-label="Illustration of a business management dashboard">
    <div className="software-top"><div><span className="software-dot" /> Bagu workspace</div><span>•••</span></div>
    <div className="software-layout"><aside><i /><i /><i /><i /><i /></aside><div className="software-main">
      <small>OVERVIEW</small><strong>Good morning, team</strong><p>Here’s what needs your attention today.</p>
      <div className="software-stats"><div><small>Open requests</small><b>08</b><span>2 need review</span></div><div><small>Completed this month</small><b>46</b><span>On track</span></div></div>
      <div className="software-table"><b>Recent activity</b>{["New customer request", "Schedule updated", "Record approved"].map((item) => <span key={item}><i />{item}<em>Today</em></span>)}</div>
    </div></div>
  </div>;
}

export default function ServiceMockup({ type }) {
  const reduceMotion = useReducedMotion();
  const Icon = icons[type] || Globe2;
  const mockups = { browser: BrowserMockup, phone: PhoneMockup, social: SocialMockup, software: SoftwareMockup };
  const Mockup = mockups[type] || BrowserMockup;

  return <div className={`service-hero-visual service-hero-visual-${type}`}>
    <div className="mockup-orbit orbit-one" /><div className="mockup-orbit orbit-two" />
    <Mockup />
    <motion.div className="new-enquiry-card" initial={reduceMotion ? false : { opacity: 0, y: 12, scale: .96 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: .6, delay: .3 }}>
      <span className="enquiry-icon"><Icon size={18} /></span><span><strong>New enquiry</strong><small>Ready for a better experience</small></span><i><Check size={14} /></i>
    </motion.div>
  </div>;
}
