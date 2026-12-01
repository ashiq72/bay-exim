"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [year, setYear] = useState("");
  useEffect(() => setYear(new Date().getFullYear()), []);
  const [menuOpen, setMenuOpen] = useState(false);
  const [formMessage, setFormMessage] = useState("Copy your enquiry details to share with Bay Exim.");

  async function handleEnquiry(event) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const message = `Hello Bay Exim,\n\nI would like to enquire about fresh vegetables.\nProduct: ${values.get("product")}\nEstimated quantity: ${values.get("quantity")}\nDestination: ${values.get("destination")}\nAdditional details: ${values.get("details") || "None"}`;
    try {
      await navigator.clipboard.writeText(message);
      setFormMessage("Enquiry copied. You can now paste it into your message to Bay Exim.");
    } catch {
      setFormMessage("Could not copy automatically. Please select and copy your details from the form.");
    }
  }

  return (<>
  <div className="announcement">FRESH PRODUCE. GLOBAL CONNECTIONS. <span>Made for business, grown with care.</span></div>
  <header className="header" id="top">
    <a className="brand" href="#top" aria-label="Bay Exim home"><span className="brand-icon"><svg viewBox="0 0 36 36" aria-hidden="true"><path d="M18 29V13M18 22C9 22 7 16 7 10c6 0 11 3 11 10M18 17c0-7 4-10 11-11 0 7-3 12-11 13" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg></span><span>BAY <b>EXIM</b><small>FRESH PRODUCE EXPORTS</small></span></a>
    <button className="menu-toggle" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)} aria-controls="navigation" aria-label="Toggle navigation"><span></span><span></span></button>
    <nav id="navigation" className={menuOpen ? "open" : ""} aria-label="Main navigation" onClick={(event) => { if (event.target.closest("a")) setMenuOpen(false); }}><a href="#about">About us</a><a href="#produce">Our produce</a><a href="#process">How it works</a><a href="#markets">Our markets</a><a className="nav-cta" href="#contact">Start an enquiry</a></nav>
  </header>
  <main>
    <section className="hero">
      <div className="hero-shade"></div>
      <div className="hero-content wrap"><div className="eyebrow light"><span></span> FRESH VEGETABLES FOR GLOBAL MARKETS</div><h1>Good food travels <em>far.</em></h1><p>Fresh vegetables, thoughtfully sourced for the markets and people you serve.</p><div className="hero-actions"><a className="button button-lime" href="#produce">Explore our produce</a><a className="text-link light-link" href="#contact">Make an enquiry <span>↗</span></a></div></div>
      <div className="hero-bottom wrap"><span>FROM THE FARM TO YOUR MARKET</span><span>FRESH THINKING. BETTER CONNECTIONS.</span></div>
    </section>
    <section className="intro section wrap" id="about"><div className="intro-label"><span className="section-kicker">WELCOME TO BAY EXIM</span><div className="sun-mark">✳</div></div><div><h2>Growing connections.<br /><em>Sharing goodness.</em></h2><div className="intro-copy"><p>Great produce brings people together. At Bay Exim, we connect Gulf buyers with fresh vegetables for the communities they serve.</p><p>Whether you are sourcing for wholesale, retail, or food service, we’re here to discuss the produce, packing, and shipment details that work for your business.</p></div></div></section>
    <section className="produce section" id="produce"><div className="wrap"><div className="section-heading"><div><span className="section-kicker">THE GOOD STUFF</span><h2>Fresh picks for<br /><em>your market.</em></h2></div><p>From everyday essentials to regional favorites, explore a taste of the vegetables you can enquire about.</p></div><div className="product-grid"><article className="product-card product-okra"><div className="product-photo"></div><div className="product-info"><div><span>FRESH VEGETABLES</span><h3>Okra</h3></div><span className="product-icon">✳</span></div></article><article className="product-card product-eggplant"><div className="product-photo"></div><div className="product-info"><div><span>FRESH VEGETABLES</span><h3>Eggplant</h3></div><span className="product-icon">✳</span></div></article><article className="product-card product-chilli"><div className="product-photo"></div><div className="product-info"><div><span>FRESH VEGETABLES</span><h3>Green chilli</h3></div><span className="product-icon">✳</span></div></article><article className="product-card product-gourd"><div className="product-photo"></div><div className="product-info"><div><span>FRESH VEGETABLES</span><h3>Gourds</h3></div><span className="product-icon">✳</span></div></article></div><div className="produce-note"><span>Product availability is subject to enquiry.</span><a href="#contact">Ask about a product <span>↗</span></a></div></div></section>
    <section className="approach section wrap" id="process"><div className="approach-copy"><span className="section-kicker">A SIMPLE WAY TO CONNECT</span><h2>From your enquiry<br />to <em>your market.</em></h2><p>Every business has different needs. Let’s start a conversation and find the right way forward together.</p><a className="button button-dark" href="#contact">Talk to Bay Exim</a></div><div className="steps"><div className="step"><div className="step-icon">✳</div><div><h3>Tell us what you need</h3><p>Share the vegetables, quantity, and destination you have in mind.</p></div></div><div className="step"><div className="step-icon">◒</div><div><h3>Discuss the details</h3><p>We’ll talk through availability, packing, and your requirements.</p></div></div><div className="step"><div className="step-icon">◎</div><div><h3>Arrange your shipment</h3><p>Work together on the next steps for getting your order to market.</p></div></div></div></section>
    <section className="markets" id="markets"><div className="wrap markets-inner"><div><span className="section-kicker light-kicker">OUR DESTINATIONS</span><h2>Rooted in fresh.<br /><em>Reaching the Gulf.</em></h2><p>Connecting produce with opportunity across the Gulf region.</p></div><div className="country-list"><span>United Arab Emirates</span><span>Saudi Arabia</span><span>Qatar</span><span>Oman</span><span>Bahrain</span><span>Kuwait</span></div></div></section>
    <section className="contact section wrap" id="contact"><div><span className="section-kicker">LET’S GROW TOGETHER</span><h2>Good things start<br />with a <em>conversation.</em></h2><p>Looking for fresh vegetables for your business? Prepare an enquiry with the details below.</p></div><form id="enquiry-form" onSubmit={handleEnquiry}><label htmlFor="product">What are you looking for?</label><input id="product" name="product" placeholder="e.g. Okra, green chilli" required /><div className="form-row"><div><label htmlFor="quantity">Estimated quantity</label><input id="quantity" name="quantity" placeholder="e.g. 500 kg" required /></div><div><label htmlFor="destination">Destination</label><input id="destination" name="destination" placeholder="e.g. Dubai, UAE" required /></div></div><label htmlFor="details">Anything else? <span>(optional)</span></label><textarea id="details" name="details" rows="3" placeholder="Tell us about your packing or delivery needs"></textarea><button className="button button-dark" type="submit">Copy enquiry details</button><p className="form-note" id="form-message" aria-live="polite">{formMessage}</p></form></section>
  </main>
  <footer><div className="wrap footer-main"><a className="brand footer-brand" href="#top"><span className="brand-icon"><svg viewBox="0 0 36 36" aria-hidden="true"><path d="M18 29V13M18 22C9 22 7 16 7 10c6 0 11 3 11 10M18 17c0-7 4-10 11-11 0 7-3 12-11 13" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg></span><span>BAY <b>EXIM</b><small>FRESH PRODUCE EXPORTS</small></span></a><p>Fresh produce. Thoughtful connections.</p><div><a href="#produce">Produce</a><a href="#markets">Markets</a><a href="#contact">Enquiries</a></div></div><div className="wrap footer-bottom"><span>© {year} Bay Exim. All rights reserved.</span><a href="#top">Back to top ↑</a></div></footer>
  
  </>);
}
