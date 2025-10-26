import '../CSS/About.css';

export default function About() {
  return (
    <div className="about container">
      <div className="left">
        <img
          src="https://res.cloudinary.com/dh7satpqr/image/upload/v1754563136/about_ejtjds.png"
          alt="about.png"
          className="about-img"
        />
        <img
          src="https://res.cloudinary.com/dh7satpqr/image/upload/v1754563133/play-icon_lomqdw.png"
          alt="play.png"
          className="play-img"
        />
      </div>
      <div className="right">
        <h3>About University</h3>
        <h2>A Place to Grow for the Leaders of Tomorrow</h2>
        <p>
          BrightFuture University is dedicated to nurturing the next generation
          of leaders, thinkers, and innovators. Our dynamic academic environment
          empowers students to pursue excellence across disciplines through
          rigorous programs, experienced faculty, and hands-on learning
          opportunities.
        </p>
        <p>
          At BrightFuture, we believe education should inspire transformation.
          Our inclusive campus fosters diversity, creativity, and global
          awareness. Students benefit from personalized support, vibrant student
          life, and a commitment to real-world impact through research,
          internships, and community engagement.
        </p>
        <p>
          With state-of-the-art facilities and a future-focused curriculum,
          BrightFuture University prepares graduates to thrive in a rapidly
          changing world. We are proud to shape individuals who lead with
          knowledge, integrity, and a deep sense of purpose.
        </p>
      </div>
    </div>
  );
}
