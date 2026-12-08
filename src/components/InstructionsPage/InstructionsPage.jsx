import "./InstructionsPage.css";
import soldierImage from "/src/assets/media/standing-solider.png"
import logoLeft from "../../assets/media/logo-left.png";
import logoRight from "../../assets/media/logo-right.png";
import gapaSymbol from "../../assets/media/GapaSymbol.png";
import readyBtn from "../../assets/media/lego-btn-ready.png";


function InstructionsPage({ onReady }) {
  return (
    <>
      <section className="instructions-screen" dir="rtl">

        <header className="page-logos">
          <img src={logoLeft} alt="סמל יחידה" />
          <img src={logoRight} alt="סמל יחידה" />
          <img className="gapa-symbol" src={gapaSymbol} alt="סמל יחידה" />
        </header> 

        <div className="speech-bubble">
          <div className="instructions-text">
            <p>
              חיילים! ברוכים הבאים
              <br />
              למבחני צמ״פ
            </p>

            <p>
              כאן תבחנו על הידע שרכשתם
              <br />
              באימון המתקדם.
              <br />
            </p>

            <p>
              שים לב חייל! המבחן הוא תלוי
              <br />
              תפקיד, לכל תפקיד יש מבחן
              <br />
              נפרד משלו.
            </p>

            <p>
             יש 9 שאלות במבחן.
              <br />
              עליך לענות על כל השאלות
              <br />
              במלואן בצורה הטובה ביותר.
            </p>

            <p className="ready-question">
              מוכן להיבחן?
            </p>
          </div>

          <button
            className="lego-ready-button"
            onClick={onReady}
            type="button"
          >

          <img src={readyBtn} />
          </button>

        </div>

        <img
          className="soldier-image"
          src={soldierImage}
          alt="חייל"
        />

      </section>
    </>
  );
}

export default InstructionsPage;
