import { useRef } from 'react';
import '../CSS/Testimonial.css';

export default function Testimonials() {
  const slider = useRef();
  let tx = 0;
  const slideForward = () => {
    if (tx > -50) tx = tx - 25;
    else tx = 0;
    slider.current.style.transform = `translateX(${tx}%)`;
  };

  const slideBackward = () => {
    if (tx < 0) tx = tx + 25;
    else tx = -50;
    slider.current.style.transform = `translateX(${tx}%)`;
  };

  return (
    <div className="testimonial container">
      <div>
        <img
          src="https://res.cloudinary.com/dh7satpqr/image/upload/v1754563133/next-icon_foqtpz.png"
          alt="next"
          className="next-btn"
          onClick={slideForward}
        />
        <img
          src="https://res.cloudinary.com/dh7satpqr/image/upload/v1754563133/back-icon_cvwyiu.png"
          alt="back"
          className="back-btn"
          onClick={slideBackward}
        />
        <div className="slider">
          <ul ref={slider}>
            <li>
              <div className="slide">
                <div className="user-info">
                  <img
                    src="https://res.cloudinary.com/dh7satpqr/image/upload/v1754563137/user-1_r1iehh.png"
                    alt="user"
                  />
                  <div>
                    <h3>Abigail Marston</h3>
                    <span>BrightFuture, Norway</span>
                  </div>
                </div>
                <p className="test-content">
                  Bright Future University transformed my life. The supportive
                  faculty, hands-on learning, and diverse community empowered me
                  to grow, achieve my goals, and step confidently into my future
                  career.
                </p>
              </div>
            </li>
            <li>
              <div className="slide">
                <div className="user-info">
                  <img
                    src="https://res.cloudinary.com/dh7satpqr/image/upload/v1754563135/user-2_idupst.png"
                    alt="user"
                  />
                  <div>
                    <h3>Rajesh Koothrapali</h3>
                    <span>BrightFuture, Sweeden</span>
                  </div>
                </div>
                <p className="test-content">
                  Bright Future University gave me real-world experience through
                  internships and career support. I graduated with confidence,
                  skills, and a job offer—ready to make a difference from day
                  one.
                </p>
              </div>
            </li>
            <li>
              <div className="slide">
                <div className="user-info">
                  <img
                    src="https://res.cloudinary.com/dh7satpqr/image/upload/v1754563134/user-3_jjdgij.png"
                    alt="user"
                  />
                  <div>
                    <h3>Ellie Williams</h3>
                    <span>BrightFuture, Sweeden</span>
                  </div>
                </div>
                <p className="test-content">
                  Bright Future University transformed my life. The supportive
                  faculty, hands-on learning, and diverse community empowered me
                  to grow, achieve my goals, and step confidently into my future
                  career.
                </p>
              </div>
            </li>
            <li>
              <div className="slide">
                <div className="user-info">
                  <img
                    src="https://res.cloudinary.com/dh7satpqr/image/upload/v1754563134/user-4_pgl4bl.png"
                    alt="user"
                  />
                  <div>
                    <h3>Joel Miller</h3>
                    <span>BrightFuture, Norway</span>
                  </div>
                </div>
                <p className="test-content">
                  The vibrant, inclusive community at Bright Future University
                  helped me grow beyond academics. I built lifelong friendships
                  and learned to lead with empathy, creativity, and purpose.
                </p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
