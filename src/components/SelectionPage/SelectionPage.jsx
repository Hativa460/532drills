import React, { useState } from 'react';
import './SelectionPage.css';
import logoLeft from "../../assets/media/logo-left.png";
import logoRight from "../../assets/media/logo-right.png";
import gapaSymbol from "../../assets/media/GapaSymbol.png";
import startBtn2 from "../../assets/media/lego-btn2.png";
import gunnerTank from "../../assets/media/solider-gunner.png";
import loaderTank from "../../assets/media/solider-loader.png";
import driverTank from "../../assets/media/solider-driver.png";

const ROLES = [
  {
    id: 'gunner',
    title: 'תותחן',
    colorClass: 'blue-brick',
    // image: 'src/assets/media/solider-gunner.png', 
    image: gunnerTank
  },
  {
    id: 'loader',
    title: 'טען',
    colorClass: 'red-brick',
    image: loaderTank
  },
  {
    id: 'driver',
    title: 'נהג',
    colorClass: 'green-brick',
    image: driverTank
  },
];

function SelectionPage({ onSelection }) {
  const [selectedRole, setSelectedRole] = useState(ROLES[0]);

  return (
    <>
      <div className='selection-screen'>
        <header className="page-logos">
          <img className="gapa-symbol" src={gapaSymbol} alt="סמל יחידה" />
          <img src={logoRight} alt="סמל יחידה" />
          <img src={logoLeft} alt="סמל יחידה" />
        </header> 

        <h1 className="title">בחר את<span></span> התפקיד שלך:</h1>

        <div className="role-selection-container" dir="rtl">
          <div className="bricks-container">
            {ROLES.map((role) => {
              const isSelected = selectedRole.id === role.id;
              return (
                <button
                  key={role.id}
                  className={`lego-brick ${role.colorClass} ${isSelected ? 'selected' : ''}`}
                  onClick={() => setSelectedRole(role)}
                >
                  <div className="lego-studs">
                    <span className="stud"></span>
                    <span className="stud"></span>
                    <span className="stud"></span>
                    <span className="stud"></span>
                  </div>
                  
                  <div className="brick-body">
                    <span className="brick-text">{role.title}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* כאן אנחנו מעבירים את התפקיד הנוכחי לפונקציה של האב */}
          <button
            className="start-button2"
            onClick={() => onSelection(selectedRole)}
            aria-label="התחל"
          >
            <img
              src={startBtn2}
              alt="התחל"
            />
          </button>

          <div className="character-container">
            <img
              src={selectedRole.image}
              alt={`איש לגו - ${selectedRole.title}`}
              className="character-image"
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default SelectionPage;