import React, { useState } from "react";
import aboutImage from "../../assets/about.jpg";
import team1 from "../../assets/team1.jpg";
import team2 from "../../assets/team2.jpg";
import team3 from "../../assets/team3.jpg";
import ImageWithLoader from "../../components/ImageWithLoader";

const About = () => {
  const [openFAQ, setOpenFAQ] = useState(null);

  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  const faqs = [
    {
      question: "How do I book an event?",
      answer:
        "Simply navigate to the 'All Events' page, find an event you like, and click 'Book Now'.",
    },
    {
      question: "Can I organize my own events?",
      answer: "Yes! Registered users can create and manage events directly.",
    },
    {
      question: "Is this platform free to use?",
      answer:
        "Yes, our core event features are free for both participants and organizers.",
    },
  ];

  return (
    <section className="min-h-screen bg-[#0f172a] pt-28 pb-20 px-4 md:px-16 lg:px-24 transition-colors text-gray-100">
      {/* Intro Section */}
      <div
        className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center bg-[#1e293b] p-8 rounded-xl shadow-lg"
        data-aos="fade-up"
      >
        <div>
          <ImageWithLoader
            src={aboutImage}
            alt="About Us"
            className="w-full h-auto rounded-xl shadow-lg"
          />
        </div>
        <div>
          <h2 className="text-4xl font-bold text-amber-400 mb-4">About Us</h2>
          <p className="text-lg mb-4 leading-relaxed text-gray-300">
            Welcome to <strong>Athletic Event Booking</strong> – your one-stop
            platform for organizing, discovering, and joining sports events.
          </p>
          <p className="text-lg leading-relaxed text-gray-400">
            Our mission is to empower communities through sport by making event
            access seamless and inspiring.
          </p>
        </div>
      </div>

      {/* Timeline */}
      <div
        className="max-w-4xl mx-auto mt-24 bg-[#334155] p-10 rounded-xl shadow-md"
        data-aos="fade-up"
      >
        <h3 className="text-3xl font-semibold text-center text-amber-400 mb-10">
          Our Journey
        </h3>
        <ul className="relative border-l-4 border-amber-400 pl-6 space-y-8 text-gray-300">
          {[
            ["2023", "Initial concept was born"],
            ["Jan 2024", "Development began"],
            ["Jun 2024", "Beta release with core features"],
            ["Jul 2024", "Official launch 🚀"],
          ].map(([date, note], idx) => (
            <li key={idx}>
              <span className="block text-sm text-gray-400">{date}</span>
              <p className="font-medium text-lg text-gray-100">{note}</p>
            </li>
          ))}
        </ul>
      </div>

      {/* Core Values */}
      <div
        className="max-w-5xl mx-auto mt-24 bg-[#1e293b] p-10 rounded-xl shadow-lg"
        data-aos="fade-up"
      >
        <h3 className="text-3xl font-bold text-amber-400 text-center mb-10">
          Our Core Values
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: "Inclusivity",
              desc: "We believe sports should welcome everyone.",
            },
            {
              title: "Community",
              desc: "We thrive on connection and shared goals.",
            },
            {
              title: "Simplicity",
              desc: "We design experiences that feel effortless.",
            },
          ].map((val, i) => (
            <div
              key={i}
              className="bg-[#334155] rounded-xl p-6 text-center shadow-md hover:shadow-amber-400/40 border border-[#475569]"
              data-aos="fade-up"
              data-aos-delay={i * 100}
            >
              <h4 className="text-xl font-semibold text-amber-300 mb-3">
                {val.title}
              </h4>
              <p className="text-gray-300">{val.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Team Section */}
      <div
        className="max-w-6xl mx-auto mt-24 bg-[#334155] p-10 rounded-xl shadow-md"
        data-aos="fade-up"
      >
        <h3 className="text-3xl font-bold text-amber-400 mb-10 text-center">
          Meet the Team
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {[team1, team2, team3].map((img, i) => (
            <div key={i} className="text-center" data-aos="zoom-in">
              <ImageWithLoader
                src={img}
                alt={`Team Member ${i + 1}`}
                className="w-32 h-32 mx-auto rounded-full border-4 border-amber-400 object-cover shadow-lg"
              />
              <h4 className="text-lg font-semibold text-amber-300 mt-4">
                Member {i + 1}
              </h4>
              <p className="text-sm text-gray-400">Role in team</p>
            </div>
          ))}
        </div>
      </div>

      {/* FAQ Section */}
      <div
        className="max-w-4xl mx-auto mt-24 bg-[#1e293b] p-8 rounded-xl shadow-md"
        data-aos="fade-up"
      >
        <h3 className="text-3xl font-bold text-amber-400 mb-8 text-center">
          Frequently Asked Questions
        </h3>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="bg-[#334155] border border-[#475569] rounded-xl"
              data-aos="fade-up"
              data-aos-delay={i * 100}
            >
              <button
                onClick={() => toggleFAQ(i)}
                className="w-full px-6 py-4 text-left flex justify-between items-center"
              >
                <span className="font-medium text-lg text-gray-100">
                  {faq.question}
                </span>
                <span className="text-xl text-amber-400">
                  {openFAQ === i ? "−" : "+"}
                </span>
              </button>
              {openFAQ === i && (
                <div className="px-6 pb-4 text-gray-300">{faq.answer}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
