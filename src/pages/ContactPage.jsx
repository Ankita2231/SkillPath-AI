import "./ContactPage.css";
import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !email || !subject || !message) {
      alert("Please fill all the fields.");
      return;
    }

    setSuccess("Your message has been submitted successfully!");

    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
  };

  return (
    <>
      <Navbar />

      <main className="contact-page">
        <h1>Contact Us</h1>

        <form className="contact-form"onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <br /><br />

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <br /><br />

          <input
            type="text"
            placeholder="Enter subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
          />

          <br /><br />

          <textarea
            placeholder="Enter your message"
            rows="5"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />

          <br /><br />

          <button type="submit">Send Message</button>
        </form>

        {success && <p className="success-message">{success}</p>}
      </main>

      <Footer />
    </>
  );
}

export default ContactPage;