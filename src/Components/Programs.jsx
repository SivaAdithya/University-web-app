import '../CSS/Programs.css';

export default function Programs() {
  return (
    <div className="programs container">
      <div className="program-body">
        <img
          src="https://res.cloudinary.com/dh7satpqr/image/upload/v1754563136/program-1_zan9xs.png"
          alt="program1"
        />
        <div className="caption">
          <img
            src="https://res.cloudinary.com/dh7satpqr/image/upload/v1754563136/program-icon-1_owfkvt.png"
            alt="icon1"
          />
          <p>Graduation Degree</p>
          Porgram 1
        </div>
      </div>
      <div className="program-body">
        <img
          src="https://res.cloudinary.com/dh7satpqr/image/upload/v1754563137/program-2_vat2js.png"
          alt="program2"
        />
        <div className="caption">
          <img
            src="https://res.cloudinary.com/dh7satpqr/image/upload/v1754563136/program-icon-2_i4ru5k.png"
            alt="icon2"
          />
          <p>Masters Degree</p>
          Porgram 2
        </div>
      </div>
      <div className="program-body">
        <img
          src="https://res.cloudinary.com/dh7satpqr/image/upload/v1754563136/program-3_gwpk1b.png"
          alt="program3"
        />
        <div className="caption">
          <img
            src="https://res.cloudinary.com/dh7satpqr/image/upload/v1754563136/program-icon-3_mawypr.png"
            alt="icon3"
          />
          <p>Research</p>
          Porgram 3
        </div>
      </div>
    </div>
  );
}
