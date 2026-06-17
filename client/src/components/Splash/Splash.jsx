import "./Splash.css";
import splashBg from "../../assets/splash-bg.png";

function Splash() {
  return (
    <div
      className="splash"
      style={{
        backgroundImage: `url(${splashBg})`,
      }}
    >
    </div>
  );
}

export default Splash;
