import { useEffect } from "react";
import "./case-study.css";

function Section({ label, title, paragraphs, children, shots }) {
  return (
    <section className="cs-section">
      <div
        className="cs-side reveal"
        style={{ position: "static", top: "auto" }}
      >
        <span className="section-label">{label}</span>
        <h2>{title}</h2>
      </div>
      <div className="cs-body reveal">
        {paragraphs && paragraphs.map((t) => <p key={t.slice(0, 24)}>{t}</p>)}
        {children}
      </div>
      {shots}
    </section>
  );
}

function Shots({ study, set, row }) {
  return (
    <div
      className={`cs-shots reveal${row ? " cs-shots--row" : ""}`}
      style={{ "--shot-ratio": study.ratio }}
    >
      {study.shots.map((s) => (
        <figure key={s.key}>
          <div
            className="cs-shot"
            style={{
              backgroundImage: `url(/images/${study.slug}/${set}-${s.key}.jpg)`,
            }}
            role="img"
            aria-label={`${set} design, ${s.label}`}
          ></div>
          <figcaption>{s.label.toUpperCase()}</figcaption>
        </figure>
      ))}
    </div>
  );
}

function FigmaShots({ study }) {
  return (
    <div
      className="cs-shots cs-shots--row reveal"
      style={{ "--shot-ratio": "39 / 20" }}
    >
      {study.figma.shots.map((f) => {
        const src = `/images/${study.slug}/figma-${f.key}.jpg`;
        return (
          <figure key={f.key}>
            <a
              href={src}
              target="_blank"
              rel="noreferrer"
              className="cs-shot-link"
              aria-label={`Open ${f.label} full size`}
            >
              <div
                className="cs-shot"
                style={{ backgroundImage: `url(${src})` }}
                role="img"
                aria-label={f.alt}
              ></div>
            </a>
            <figcaption>{f.label.toUpperCase()}</figcaption>
          </figure>
        );
      })}
    </div>
  );
}

function Audit({ study }) {
  const { audit } = study;
  return (
    <div className="cs-audit reveal">
      <figure className="cs-audit-figure">
        <div className="cs-audit-frame">
          <img
            src={`/images/${study.slug}/${audit.image}.jpg`}
            alt={audit.alt}
            loading="lazy"
          />
          {audit.pins.map((p, i) => (
            <span
              key={p.title}
              className="cs-pin"
              style={{ left: `${p.x}%`, top: `${p.y}%` }}
              aria-hidden="true"
            >
              {i + 1}
            </span>
          ))}
        </div>
        <figcaption>{audit.caption.toUpperCase()}</figcaption>
      </figure>
      <ol className="cs-audit-list">
        {audit.pins.map((p, i) => (
          <li key={p.title}>
            <span className="cs-pin cs-pin--static">{i + 1}</span>
            <div>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Phones({ study }) {
  return (
    <div className="cs-phones reveal">
      {study.mobile.screens.map((s) => (
        <figure key={s.key}>
          <div className="cs-phone">
            <img
              src={`/images/${study.slug}/mobile-${s.key}.png`}
              alt={s.alt}
              loading="lazy"
            />
          </div>
          <figcaption>{s.label.toUpperCase()}</figcaption>
          <p>{s.text}</p>
        </figure>
      ))}
    </div>
  );
}

function CaseStudy({ study }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 },
    );
    document.querySelectorAll(".cs .reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <main className="site-shell cs">
      <div className="portfolio">
        <header className="navbar">
          <a href="#home" className="brand">
            <span className="brand-name">matt swales®</span>
            <span className="brand-description">
              UX/UI designer & full-stack developer
            </span>
          </a>
          <nav className="nav-links">
            <a href="#work">← Back to work</a>
            <a href="#contact" className="nav-contact">
              Let’s talk ↗
            </a>
          </nav>
        </header>

        <section className="cs-hero">
          <span className="cs-kicker">
            <span className="location-dot"></span>
            {study.kicker}
          </span>
          <h1>
            {study.titleStart}
            <em>{study.titleEm}</em>
            {study.titleEnd}
          </h1>
          <dl className="cs-meta">
            {study.meta.map((m) => (
              <div key={m.label}>
                <dt>{m.label}</dt>
                <dd>
                  {m.href ? (
                    <a href={m.href} target="_blank" rel="noreferrer">
                      {m.value}
                    </a>
                  ) : (
                    m.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <Section
          label="OVERVIEW"
          title="Project overview"
          paragraphs={study.overview}
        />

        {study.problem && (
          <Section
            label="PROBLEM"
            title="The problem"
            paragraphs={study.problem.paragraphs}
          >
            {study.problem.goals && (
              <>
                <h3 className="cs-subhead">Design goals</h3>
                <ul className="cs-goals">
                  {study.problem.goals.map((g) => (
                    <li key={g}>{g}</li>
                  ))}
                </ul>
              </>
            )}
          </Section>
        )}

        <Section
          label="BEFORE"
          title="Original design"
          paragraphs={study.original}
          shots={<Shots study={study} set="original" row />}
        />

        {study.audit && (
          <Section
            label="AUDIT"
            title="What wasn’t working"
            paragraphs={study.audit.intro}
            shots={<Audit study={study} />}
          />
        )}

        {study.decisions && (
          <Section label="DECISIONS" title="Challenges and decisions">
            <ul className="cs-decisions">
              {study.decisions.map((d) => (
                <li key={d.title}>
                  <h3>{d.title}</h3>
                  <p className="cs-challenge">{d.challenge}</p>
                  <p className="cs-decision">{d.decision}</p>
                  {d.result && <p className="cs-result">{d.result}</p>}
                </li>
              ))}
            </ul>
          </Section>
        )}

        <Section
          label="AFTER"
          title="The redesign"
          paragraphs={study.redesign}
          shots={<Shots study={study} set="redesign" row />}
        />

        {study.figma && (
          <Section
            label="FIGMA"
            title={study.figma.title}
            paragraphs={study.figma.paragraphs}
            shots={<FigmaShots study={study} />}
          />
        )}

        {study.mobile && (
          <Section
            label="MOBILE"
            title={study.mobile.title}
            paragraphs={study.mobile.paragraphs}
            shots={<Phones study={study} />}
          />
        )}

        {study.priorities && (
          <Section label="FOCUS" title="Design priorities">
            <ul className="cs-priorities">
              {study.priorities.map((p) => (
                <li key={p.title}>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </li>
              ))}
            </ul>
          </Section>
        )}

        {study.reflection && (
          <Section label="REFLECTION" title="What I’d do next">
            <div className="cs-reflection">
              {study.reflection.learned && (
                <div>
                  <h3 className="cs-subhead">What I learned</h3>
                  <ul className="cs-goals">
                    {study.reflection.learned.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
              )}
              {study.reflection.next && (
                <div>
                  <h3 className="cs-subhead">Next steps</h3>
                  <ul className="cs-goals">
                    {study.reflection.next.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </Section>
        )}

        <section className="cs-outcome">
          <div className="reveal">
            <span className="section-label">OUTCOME</span>
            <p className="cs-outcome-text">{study.outcome}</p>
          </div>
          <div className="cs-outcome-links">
            <a href="#work">← Back to work</a>
            <a href={study.link.href} target="_blank" rel="noreferrer">
              {study.link.label}
            </a>
            <a href={study.next.href}>{study.next.label}</a>
          </div>
        </section>
      </div>
    </main>
  );
}

export default CaseStudy;
