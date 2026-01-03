// import "../../style/ContectUs/ContectUs.css";
import "../../style/Services_numerology/services.css";

const Services = () => {
  const servicesData = [
    {
      icon: "✧",
      title: "Life Path Number",
      desc: "Understand your core purpose, strengths, and the journey your soul has chosen."
    },
    {
      icon: "☉",
      title: "Destiny Number",
      desc: "Reveal your long-term goals, achievements, and karmic direction."
    },
    {
      icon: "❂",
      title: "Expression Number",
      desc: "Discover how you express yourself and your natural talents."
    },
    {
      icon: "☽",
      title: "Soul Urge Number",
      desc: "Explore your inner desires, emotional needs, and motivations."
    },
    {
      icon: "◈",
      title: "Personality Number",
      desc: "Understand how the world perceives you and your outward behavior."
    },
    {
      icon: "𓂀",
      title: "Name Numerology",
      desc: "Analyze how your name vibrations influence success and harmony."
    },
    {
      icon: "☯",
      title: "Compatibility",
      desc: "Check relationship harmony using numerological alignment."
    },
    {
      icon: "∞",
      title: "Remedies & Guidance",
      desc: "Practical numerology-based remedies to restore balance in life."
    }
  ];

  return (
    <div className="services-page">

      <div className="services-intro">
        <h1>Our Numerology Services</h1>
        <p>
          Discover the hidden patterns of your life through numbers.
          Each service is designed to bring clarity, balance, and self-awareness.
        </p>
      </div>

      <div className="services-grid">
        {servicesData.map((service, index) => (
          <div className="service-card" key={index}>
            <div className="service-icon">{service.icon}</div>
            <h3>{service.title}</h3>
            <p>{service.desc}</p>
          </div>
        ))}
      </div>

      <div className="services-cta">
        <h2>Let Numbers Guide You</h2>
        <p>
          Every number carries meaning.  
          Discover yours and move forward with clarity and confidence.
        </p>
      </div>

    </div>
  );
};

export default Services;
