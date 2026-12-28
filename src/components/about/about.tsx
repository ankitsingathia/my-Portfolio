import React, { useState, useEffect } from "react";
import "./about.scss";
import { useTrack } from "../../track";

import portrait from "../../assets/me/webp/potrait.webp";
import headshot from "../../assets/me/webp/headshot.webp";

const photos = [
  { src: portrait, alt: "Ankit Singathia" },
  { src: headshot, alt: "Ankit Singathia, portrait" },
];

const CROSSFADE_INTERVAL_MS = 5000;

const About: React.FC = () => {
  const { track } = useTrack();
  // Start on a random photo (as before), then alternate between them.
  const [index, setIndex] = useState(() =>
    Math.floor(Math.random() * photos.length)
  );

  useEffect(() => {
    if (photos.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(
      () => setIndex((i) => (i + 1) % photos.length),
      CROSSFADE_INTERVAL_MS
    );
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="about-container" id="about">
      <section className="about-intro">
        <div className="about-text">
          <h2 className="about-title">About Me</h2>
          <p>
            I'm <span className="purple-text">Ankit Singathia</span>, an engineer who writes software and works with data.
            I graduated in Electronics and Communication Engineering from{" "}
            <span className="purple-text">MNIT Jaipur</span> in 2026 and work as a Graduate Engineer Trainee in
            Energy &amp; Utilities at <span className="purple-text">Jindal SAW, Nashik</span>.
          </p>
          <p>
            At work I replaced a five-step Excel billing process with a web app, and checked its output cell by cell
            against the team's own workbooks. Before that I was a{" "}
            <span className="purple-text">
              Software Development Intern at{" "}
              <a
                href="https://www.airtel.in/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Bharti Airtel
              </a>
            </span>, building a chat backend for support agents.
          </p>
          {track === "data" ? (
            <p>
              In data work I test the numbers before I trust them. In Google's store data I found three tracking
              faults before measuring the funnel. In US fund filings I removed $44.6bn of double counting before
              ranking the borrowers.
            </p>
          ) : (
            <p>
              In software I like the parts that break quietly: two people typing on the same line, a server that
              restarts mid-edit, an AI answer that sounds right and isn't.{" "}
              <span className="purple-text">CodeTogether</span> and <span className="purple-text">ConfigTrace</span>{" "}
              are both about that.
            </p>
          )}
          <p>
            Outside code I make films. I was <span className="purple-text">General Secretary of the Film Making Club</span> at
            MNIT, leading a team of more than 20.
          </p>
          <p>
            You can reach me on{" "}
            <a
              href="https://www.linkedin.com/in/ankit-singathia-467203258/"
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: "none" }}
            >
              LinkedIn
            </a>{" "}
            and{" "}
            <a
              href="https://github.com/ankitsingathia"
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: "none" }}
            >
              GitHub
            </a>
            .
          </p>
        </div>
        <div className="about-photo">
          {/* Both photos are stacked and cross-faded, so the box never resizes
              even though the two images have different aspect ratios. */}
          <div className="photo-stack">
            {photos.map((p, i) => (
              <img
                key={p.src}
                src={p.src}
                alt={i === index ? p.alt : ""}
                aria-hidden={i === index ? undefined : true}
                className={i === index ? "is-visible" : ""}
                loading="lazy"
                decoding="async"
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
