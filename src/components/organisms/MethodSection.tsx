import methodSteps, { methodExpectation } from "../../data/method";
import "./MethodSection.css";

function MethodSection() {
  return (
    <section
      className="method-section"
      id="methode"
      aria-labelledby="method-title"
    >
      <div className="container">
        <p className="method-section__label">Comment ça se passe</p>
        <h2 className="method-section__title" id="method-title">
          Cinq étapes, un seul interlocuteur.
        </h2>

        <div className="method-section__layout">
          <ol className="method-section__list">
            {methodSteps.map((step, index) => (
              <li key={step.id} className="method-section__step">
                <span className="method-section__number" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="method-section__body">
                  <h3 className="method-section__step-title">{step.title}</h3>
                  <p className="method-section__step-text">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <aside className="method-section__expectation">
            <h3 className="method-section__expectation-title">
              {methodExpectation.title}
            </h3>
            <p className="method-section__expectation-text">
              {methodExpectation.description}
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}

export default MethodSection;
