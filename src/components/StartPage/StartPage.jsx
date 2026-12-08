import "./StartPage.css";
import logoLeft from "../../assets/media/logo-left.png";
import logoRight from "../../assets/media/logo-right.png";
import gapaSymbol from "../../assets/media/GapaSymbol.png";
import startBtn from "../../assets/media/lego-btn-start.png";
import gunnerTank from "../../assets/media/solider-gunner.png";

function StartPage({ onStart }) {
  return (
    <>
      <section className="start-screen" dir="rtl">

        <header className="page-logos">
          <img src={logoLeft} alt="סמל יחידה" />
          <img src={logoRight} alt="סמל יחידה" />
          <img className="gapa-symbol" src={gapaSymbol} alt="סמל יחידה" />
        </header> 

        <div className="hero-content">
          <h1 className="hero-title">
            <span>לומדת</span>
            <span>תרגולות</span>
            <span>צמ״פ</span>
          </h1>

          <button
            className="start-button"
            onClick={onStart}
            aria-label="התחל לומדה"
          >

            <img
              src={startBtn}
              alt="התחל לומדה"
            />
          </button>

        </div>

        <div className="tank-container">
          <img
            src={gunnerTank}
            alt="טנק"
            className="hero-tank"
          />
        </div>

      </section>
    </>
  );
}

export default StartPage;