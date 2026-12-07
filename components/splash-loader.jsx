export default function SplashLoader() {
  return (
    <div aria-live="polite" className="loader">
      <div className="loader-center">
        <div aria-hidden="true" className="loader-mark">
          <span className="loader-letter">C</span>
          <span className="loader-letter">l</span>
          <span className="loader-letter">e</span>
          <span className="loader-letter">v</span>
          <span className="loader-letter">r</span>
          <span className="loader-letter loader-dot">.</span>
        </div>
        <p>Nous créons ce qui vous fait avancer.</p>
        <div aria-label="Chargement" className="loader-state">
          <i />
        </div>
      </div>
    </div>
  );
}
