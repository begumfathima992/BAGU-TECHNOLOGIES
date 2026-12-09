import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, RotateCcw } from "lucide-react";
import SEO from "../components/SEO.jsx";
import PageHero from "../components/PageHero.jsx";
import { Reveal } from "../components/motion.jsx";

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
  if (score >= 63) return { title: "A promising base with room to improve", text: "You have several useful foundations in place. Focus on the gaps that create the most friction for customers and measure the result of each change." };
  if (score >= 38) return { title: "Some important opportunities", text: "A few core parts of the online experience may be making it harder for customers to take the next step. Start with clarity, mobile usability and a reliable enquiry path." };
  return { title: "A good moment to review the essentials", text: "Your answers suggest customers may be missing key information or a clear route to contact you. A short review can identify the most useful first improvements." };
}

export default function WebsiteScore() {
  const [answers, setAnswers] = useState(() => Array(questions.length).fill(null));
  const answered = answers.filter((answer) => answer !== null).length;
  const complete = answered === questions.length;
  const score = Math.round((answers.filter(Boolean).length / questions.length) * 100);
  const advice = adviceFor(score);
  const setAnswer = (index, value) => setAnswers((current) => current.map((answer, i) => (i === index ? value : answer)));

  return (
    <>
      <SEO title="Free Website Score" description="Answer eight quick questions to get a website health score and practical next steps for your business." />
      <PageHero
        breadcrumbs={[{ label: "Free website score" }]}
        eyebrow="Free online tool"
        title="How well is your website working for your business?"
        text="Answer eight quick questions for a simple score and practical ideas to improve your customers’ experience. Your answers stay in your browser."
      />
      <section className="section section--alt" aria-labelledby="score-heading">
        <div className="container score-layout">
          <div className="score-list">
            <h2 id="score-heading" className="sr-only">Website self-assessment</h2>
            {questions.map((question, index) => (
              <fieldset className="score-q" key={question}>
                <legend><span>{String(index + 1).padStart(2, "0")}</span>{question}</legend>
                <div className="score-answers">
                  {[[true, "Yes"], [false, "Not yet"]].map(([value, label]) => (
                    <button key={label} type="button" className="filter-btn" aria-pressed={answers[index] === value} onClick={() => setAnswer(index, value)}>
                      {label}
                    </button>
                  ))}
                </div>
              </fieldset>
            ))}
          </div>
          <Reveal as="aside" className="card score-result" aria-live="polite">
            <span className="eyebrow">Your website score</span>
            <div className="score-number">{complete ? score : "--"}<small>/100</small></div>
            <div className="progress" role="progressbar" aria-label="Questions answered" aria-valuemin={0} aria-valuemax={questions.length} aria-valuenow={answered}>
              <span style={{ width: `${complete ? score : (answered / questions.length) * 100}%` }} />
            </div>
            {complete ? (
              <>
                <h2>{advice.title}</h2>
                <p>{advice.text}</p>
                <Link className="btn btn--primary" to="/contact?topic=websites">Get a free review <ArrowRight size={18} /></Link>
                <button className="reset-btn" type="button" onClick={() => setAnswers(Array(questions.length).fill(null))}><RotateCcw size={16} aria-hidden="true" /> Start again</button>
              </>
            ) : (
              <>
                <h2>Answer all eight questions</h2>
                <p>Choose “Yes” or “Not yet” for each statement. {answered} of {questions.length} answered.</p>
              </>
            )}
          </Reveal>
        </div>
      </section>
    </>
  );
}
