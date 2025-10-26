import { useState } from 'react';
import '../CSS/Contact.css';

export default function Contact() {
  const timer = setTimeout(() => {
    setResult('');
  }, 5000);

  const [result, setResult] = useState('');
  const sendMail = async (event) => {
    event.preventDefault();
    setResult('Sending....');
    const formData = new FormData(event.target);

    formData.append('access_key', 'c1af4944-c7e0-4291-8145-fef19fbf90aa');

    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      body: formData,
    });

    const data = await response.json();

    if (data.success) {
      setResult('Form Submitted Successfully');
      event.target.reset();
      setTimeout();
    } else {
      console.log('Error', data);
      setResult(data.message);
    }
  };
  return (
    <div className="contact container">
      <div className="contact-col">
        <h3>
          Send Us A Message{' '}
          <img
            src="https://res.cloudinary.com/dh7satpqr/image/upload/v1754563133/msg-icon_arcbmj.png"
            alt="messagee"
          />
        </h3>
        <p>
          Have questions about admissions, programs, or campus life? Our Bright
          Future University team is here to help. Reach out today—we’re ready to
          support your journey and provide the answers you need to plan your
          future.
        </p>
        <ul>
          <li>
            <img
              src="https://res.cloudinary.com/dh7satpqr/image/upload/v1754563134/mail-icon_k8fvik.png"
              alt="main"
            />
            bright-future@edusity.com
          </li>
          <li>
            <img
              src="https://res.cloudinary.com/dh7satpqr/image/upload/v1754563135/phone-icon_tmjwrc.png"
              alt="phone"
            />
            +46 7781 1287
          </li>
          <li>
            <img
              src="https://res.cloudinary.com/dh7satpqr/image/upload/v1754563133/location-icon_rtcjsc.png"
              alt="location"
            />
            22, lane 2, City 1, Sweeden
          </li>
        </ul>
      </div>
      <div className="contact-col">
        Col2
        <form onSubmit={sendMail}>
          <label>Your Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter your Name"
            required
          />
          <label>Phone Number</label>
          <input
            type="tel"
            name="phone"
            placeholder="Enter your Phone Number"
            required
          />
          <label>Write your Message Here</label>
          <textarea
            name="message"
            id="message"
            rows="5"
            placeholder="Enter your message"
            required
          />
          <button type="submit" className="button dark-button">
            Submit Now
            <img
              src="https://res.cloudinary.com/dh7satpqr/image/upload/v1754563134/white-arrow_kaxgd1.png"
              alt="arrow"
            />
          </button>
        </form>
        <span>{result}</span>
      </div>
    </div>
  );
}
