/* eslint-disable @next/next/no-img-element -- static export, images are already sized */
import { getBackground, getProfile, getProjects, getServices, type Side } from "@/content";

// The logic of this page:
//   left = clinic, right = code, in every row and at every width
//   a project reads across: problem, product, solution
//   the blue dot marks what both sides make together

function Row({ left, mid, right, className = "" }: {
  left: React.ReactNode;
  mid?: React.ReactNode;
  right: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`row ${className}`}>
      <div className="left">{left}</div>
      <div className="mid">{mid}</div>
      <div className="right">{right}</div>
    </div>
  );
}

const Text = ({ html }: { html: string }) =>
  html ? <div className="text" dangerouslySetInnerHTML={{ __html: html }} /> : null;

const Half = ({ side }: { side: Side }) => (
  <>
    <h3>{side.title}</h3>
    <Text html={side.html} />
  </>
);

const Out = ({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) => (
  <a href={href} className={className} target="_blank" rel="noreferrer">
    {children}
  </a>
);

export default function Home() {
  const profile = getProfile();
  const projects = getProjects();
  const services = getServices();
  const background = getBackground();
  const name = (p: { title: string; link?: string }) =>
    p.link ? <Out href={p.link} className="name">{p.title}</Out> : <span className="name">{p.title}</span>;

  const source = (p: { title: string; source?: string }) =>
    p.source && (
      <Out href={p.source} className="button plain source">
        Source code<span className="sr-only"> of {p.title}</span>
      </Out>
    );

  return (
    <>
      <header className="row top">
        <div className="left">
          <a href="#top">{profile.name}</a>
          <span className="label">Clinic</span>
        </div>
        <div className="mid" />
        <div className="right">
          <span className="label">Code</span>
          <nav>
            <a href="#work">Work</a>
            <a href="#services">Services</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main id="top">
        <h1 className="sr-only">{profile.name}, doctor and developer</h1>
        <Row
          className="hero"
          left={<><p className="big">{profile.clinic.title}</p><Text html={profile.clinic.html} /></>}
          mid={<img src={profile.photo} alt={profile.name} width={400} height={400} />}
          right={<><p className="big">{profile.code.title}</p><Text html={profile.code.html} /></>}
        />
        <div className="together">
          <p className="dot">{profile.together}</p>
          <Out href={profile.bookingLink} className="button">Book a call</Out>
        </div>

        <section id="work">
          <h2 className="dot">{profile.projectsTitle}</h2>
          {projects.map((p) =>
            p.image ? (
              <Row
                key={p.id}
                className="project"
                left={<Half side={p.clinic} />}
                mid={<><img src={p.image} alt={`${p.title} screenshot`} loading="lazy" /><div className="dot">{name(p)}</div></>}
                right={<><Half side={p.code} />{p.type && <p className="type">{p.type}</p>}{source(p)}</>}
              />
            ) : (
              <Row
                key={p.id}
                className="line"
                left={<><p>{p.clinic.title}</p><Text html={p.clinic.html} /></>}
                mid={<div className="dot small">{name(p)}</div>}
                right={<><p>{p.code.title}</p><Text html={p.code.html} />{source(p)}</>}
              />
            )
          )}
        </section>

        <section id="services">
          <h2 className="dot">{services.title}</h2>
          {services.rows.map((s) => (
            <Row
              key={s.name}
              className="line"
              left={<p>{s.clinic}</p>}
              mid={<div className="dot small"><span className="name">{s.name}</span></div>}
              right={<p>{s.code}</p>}
            />
          ))}
        </section>

        <section id="background">
          <h2 className="dot">{background.title}</h2>
          <Row
            className="lists"
            left={<><h3>{background.clinic.title}</h3><ul>{background.clinic.items.map((i) => <li key={i}>{i}</li>)}</ul></>}
            right={<><h3>{background.code.title}</h3><ul>{background.code.items.map((i) => <li key={i}>{i}</li>)}</ul></>}
          />
        </section>
      </main>

      <footer id="contact">
        <h2 className="dot">{profile.contactTitle}</h2>
        <div className="actions">
          <Out href={profile.bookingLink} className="button">Book a call</Out>
          <a href={`mailto:${profile.email}`} className="button plain">Email</a>
          <Out href={`https://wa.me/${profile.whatsapp.replace(/\D/g, "")}`} className="button plain">WhatsApp</Out>
        </div>
        <p className="links">
          <Out href={profile.linkedin}>LinkedIn</Out>
          <Out href={profile.github}>GitHub</Out>
        </p>
      </footer>
    </>
  );
}
