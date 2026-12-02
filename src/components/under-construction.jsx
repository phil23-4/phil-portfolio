import "./under-construction.css";

export default function UnderConstruction() {
  return (
    <main className="maintenance-page">
      <div className="maintenance-page__glow" aria-hidden="true" />

      <header className="maintenance-header">
        <a className="maintenance-brand" href="/" aria-label="Phillip Chapita home">
          <span className="maintenance-brand__mark">PC</span>
          <span>Phillip Chapita</span>
        </a>
        <span className="maintenance-header__status">
          <span aria-hidden="true" />
          Site maintenance
        </span>
      </header>

      <section className="maintenance-content" aria-labelledby="maintenance-title">
        <div className="maintenance-art" aria-hidden="true">
          <div className="maintenance-art__orbit maintenance-art__orbit--outer" />
          <div className="maintenance-art__orbit maintenance-art__orbit--inner" />
          <div className="maintenance-art__spark maintenance-art__spark--one">✳</div>
          <div className="maintenance-art__spark maintenance-art__spark--two">✦</div>
          <div className="maintenance-art__tile">
            <svg viewBox="0 0 96 96" fill="none">
              <path d="M22 66h52" />
              <path d="m31 66 8-24h18l8 24" />
              <path d="M39 42c0-11 5-18 9-18s9 7 9 18" />
              <path d="M34 42h28" />
              <path d="m43 52 5 5 5-5" />
              <path d="M48 57v9" />
            </svg>
          </div>
          <span className="maintenance-art__label maintenance-art__label--top">
            polishing things up
          </span>
          <span className="maintenance-art__label maintenance-art__label--bottom">
            be right back
          </span>
        </div>

        <p className="maintenance-eyebrow">Taking a short break</p>
        <h1 id="maintenance-title">
          Making things
          <br />
          <span>a little better.</span>
        </h1>
        <p className="maintenance-description">
          The site is taking a brief pause while I make a few improvements.
          Please check back soon — I’ll be back online shortly.
        </p>

        <div className="maintenance-actions">
          <a className="maintenance-button" href="mailto:info@phillipchapita.com">
            Get in touch
            <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M4.5 10h11m0 0-4.5-4.5M15.5 10 11 14.5" />
            </svg>
          </a>
        </div>
      </section>

      <footer className="maintenance-footer">
        <span>Phillip Francis Chapita</span>
        <span>Thank you for your patience</span>
      </footer>
    </main>
  );
}
