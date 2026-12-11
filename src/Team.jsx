import React from "react";
import "./team.css";

const people = [
  {
    "name": "Kärt Tammiste",
    "role": "Matter Operations Lead",
    "bio": "Maps how a matter moves from first intake to a reviewable packet with deadlines, missing documents, and a clear next owner.",
    "image": "/team-portraits/kart-tammiste.jpg"
  },
  {
    "name": "Artur Kovaljov",
    "role": "Evidence Systems Lead",
    "bio": "Defines how source records, changes, and review history stay attached to a matter for the person supervising it.",
    "image": "/team-portraits/artur-kovaljov.jpg"
  }
];

export function Team({ standalone = false }) {
  const Heading = standalone ? "h1" : "h2";
  return (
    <section className="portfolio-team team-legalmatterops" id="team" aria-labelledby="team-heading">
      <div className="portfolio-team-inner">
        <header className="portfolio-team-intro">
          <p className="portfolio-team-location">Tallinn, Estonia</p>
          <Heading className="portfolio-team-heading" id="team-heading">Meet the LegalMatterOps team</Heading>
          <p>The perspectives behind LegalMatterOps’s work on matter readiness and supervised legal workflows.</p>
        </header>
        <ul className="portfolio-team-profiles" role="list">
          {people.map(({ name, role, bio, image }) => (
            <li key={name}>
              <article className="portfolio-team-profile">
                <div className="portfolio-team-photo">
                  <img src={image} alt="" width="508" height="824" loading="lazy" decoding="async" />
                </div>
                <div className="portfolio-team-copy">
                  <h3>{name}</h3>
                  <p className="portfolio-team-role">{role}</p>
                  <p>{bio}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
        {!standalone && (
          <p className="portfolio-team-page-link">
            <a href="/team/">View the Team page <span aria-hidden="true">↗</span></a>
          </p>
        )}
        <p className="portfolio-team-note">Fictional team profiles with generated portraits.</p>
      </div>
    </section>
  );
}
