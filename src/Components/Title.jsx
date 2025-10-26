import '../CSS/Title.css';

export default function ({ title, subtitle }) {
  return (
    <div className="title container">
      <p className="title-body">{subtitle}</p>
      <h2>{title}</h2>
    </div>
  );
}
