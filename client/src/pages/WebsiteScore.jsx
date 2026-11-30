import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Check, RotateCcw } from "lucide-react";
import { FadeIn } from "../App.jsx";
import PageHero from "../components/PageHero.jsx";
import SEO from "../components/SEO.jsx";

const questions = [
  "Can visitors understand what your business offers within a few seconds?",
  "Does your website work comfortably on a mobile phone?",
  "Can customers find a clear way to contact, book or buy?",
  "Do your pages load quickly on a typical mobile connection?",
  "Does your website explain why customers should choose you?",
  "Are your contact and booking forms easy to complete?",
  "Can you measure visits, enquiries or completed bookings?",
  "Is your website information reviewed and updated regularly?"
];

function adviceFor(score) {
  if (score >= 88) return { title: "A strong digital foundation", text: "Your answers point to good fundamentals. Keep monitoring the customer journey and prioritise improvements using real enquiry and conversion data." };
  if (score >= 63) return { title: "A promising base with room to improve", text: "You have several useful foundations in place. Focus on the unanswered needs that create the most friction for customers and measure the result of each change." };
  if (score >= 38) return { title: "Some important opportunities to address", text: "A few core parts of the online experience may be making it harder for customers to take the next step. Start with clarity, mobile usability and a reliable enquiry path." };
  return { title: "A good moment to review the essentials", text: "Your answers suggest that customers may be missing key information or a clear route to contact you. A short review can help identify the most useful first improvements." };
}

export default function WebsiteScore() {
  const [answers, setAnswers] = useState(Array(questions.length).fill(null));
  const answeredCount = answers.filter((answer) => answer !== null).length;
  const complete = answeredCount === questions.length;
  const score = useMemo(() => Math.round((answers.filter(Boolean).length / questions.length) * 100), [answers]);
  const advice = adviceFor(score);

  function updateAnswer(index, value) {
    setAnswers((current) => current.map((answer, answerIndex) => answerIndex === index ? value : answer));
  }

  return <>
    <SEO title="Free Website Score" description="Answer eight questions to get a quick website health score and practical next steps for your business." />
    <PageHero eyebrow="Free online tool" title="How well is your website working for your business?" text="Answer eight quick questions for a simple score and practical ideas to improve your customers’ experience." />
    <section className="score-tool-section section-pad"><div className="container score-tool-grid">
      <div className="score-questions" aria-label="Website self-assessment">
        {questions.map((question, index) => <FadeIn key={question}><fieldset className="score-question"><legend><span>{String(index + 1).padStart(2, "0")}</span>{question}</legend><div className="score-answers">
          {[true, false].map((value) => <button key={String(value)} type="button" aria-pressed={answers[index] === value} className={answers[index] === value ? "score-answer selected" : "score-answer"} onClick={() => updateAnswer(index, value)}>{value ? "Yes" : "Not yet"}</button>)}
        </div></fieldset></FadeIn>)}
      </div>
      <aside className={`score-result ${complete ? "is-complete" : ""}`} aria-live="polite">
        <span className="eyebrow">Your website score</span>
        <div className="score-number">{complete ? score : "--"}<small>/100</small></div>
        <div className="score-progress" role="progressbar" aria-label="Questions answered" aria-valuemin="0" aria-valuemax={questions.length} aria-valuenow={answeredCount}><span style={{ width: `${complete ? score : (answeredCount / questions.length) * 100}%` }} /></div>
        {complete ? <><h2>{advice.title}</h2><p>{advice.text}</p><Link className="button" to="/contact?topic=websites">Book a free review <ArrowUpRight size={17} /></Link></> : <><h2>Answer all eight questions</h2><p>Choose “Yes” or “Not yet” for each statement. Your result will include guidance based on your answers.</p><span className="answered-count">{answeredCount} of {questions.length} answered</span></>}
        {complete && <button className="reset-score" type="button" onClick={() => setAnswers(Array(questions.length).fill(null))}><RotateCcw size={15} /> Start again</button>}
      </aside>
    </div></section>
    <section className="score-note section-pad section-tint"><div className="container score-note-inner"><span><Check size={19} /></span><p>This self-assessment is a starting point, not a technical audit. A tailored review can take your business goals and audience into account.</p><Link to="/contact?topic=websites">Request a review <ArrowUpRight size={16} /></Link></div></section>
  </>;
}
