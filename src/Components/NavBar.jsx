import { useEffect, useState } from 'react';
import '../CSS/Navbar.css';

export default function NavBar() {
  function contact() {
    alert('button clicked');
  }

  const [sticky, setSticky] = useState(false);

  useEffect(() => {
    window.addEventListener('scroll', () => {
      window.scrollY > 50 ? setSticky(true) : setSticky(false);
    });
  }, []);

  return (
    <div className="container">
      <nav className={`nav-main ${sticky ? 'dark-nav' : ''}`}>
        <img
          src="https://res.cloudinary.com/dh7satpqr/image/upload/v1754563134/logo_ky6dmz.png"
          alt="logo"
          className="logo"
        />
        <ul>
          <li>Home</li>
          <li>Program</li>
          <li>Campus</li>
          <li>Testimonials</li>
          <li>
            <button className="button" onClick={contact}>
              Contact us
            </button>
          </li>
        </ul>
      </nav>
    </div>
  );
}
