
"use client";

import { useEffect, useState } from "react";

type Destination = {
  city: string;
  country: string;
  trend: string;
  category: string;
  score: number;
};

export default function Home() {
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("/api")
      .then((response) => response.json())
      .then((data) => {
        setDestinations(data.destinations || []);
      })
      .catch(() => setDestinations([]))
      .finally(() => setLoading(false));
  }, []);

  const filtered = destinations.filter((item) =>
    `${item.city} ${item.country}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="dashboard">
      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">GLOBAL TOURISM INTELLIGENCE</span>
          <h1>
            Discover the
            <br />
            <span>Future of Travel.</span>
          </h1>
          <p>
            Explore emerging destinations, global tourism trends
            and the next generation of travel opportunities.
          </p>

          <div className="hero-actions">
            <a href="#destinations" className="primary-button">
              Explore Destinations →
            </a>
            <a href="#intelligence" className="secondary-button">
              View Intelligence
            </a>
          </div>
        </div>

        <div className="hero-stat">
          <span>GLOBAL DESTINATION INDEX</span>
          <strong>2026</strong>
          <p>Tourism intelligence dashboard</p>
        </div>
      </section>

      <section className="stats-grid" id="intelligence">
        <div className="stat-card">
          <span>DESTINATIONS</span>
          <strong>{destinations.length || "—"}</strong>
          <small>Currently monitored</small>
        </div>
        <div className="stat-card">
          <span>TOP DESTINATION</span>
          <strong>94/100</strong>
          <small>Demo intelligence score</small>
        </div>
        <div className="stat-card">
          <span>PLATFORM</span>
          <strong>GLOBAL</strong>
          <small>Tourism intelligence</small>
        </div>
        <div className="stat-card">
          <span>YEAR</span>
          <strong>2026</strong>
          <small>Current edition</small>
        </div>
      </section>

      <section className="destinations-section" id="destinations">
        <div className="section-heading">
          <div>
            <span className="eyebrow">DISCOVER THE WORLD</span>
            <h2>Emerging Destinations</h2>
            <p>Explore destinations featured in the TravelOS demo dataset.</p>
          </div>
          <span className="live-label">● PLATFORM DEMO</span>
        </div>

        <input
          className="search-box"
          placeholder="Search city or country..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {loading ? (
          <p>Loading destinations...</p>
        ) : (
          <div className="destination-grid">
            {filtered.map((item) => (
              <article className="destination-card" key={item.city}>
                <div className="destination-top">
                  <span className="destination-category">
                    {item.category}
                  </span>
                  <span className="trend">{item.trend}</span>
                </div>
                <h3>{item.city}</h3>
                <p className="country">{item.country}</p>
                <div className="score-row">
                  <span>Intelligence score</span>
                  <strong>{item.score}/100</strong>
                </div>
                <div className="score-track">
                  <div style={{ width: `${item.score}%` }} />
                </div>
              </article>
            ))}
            {filtered.length === 0 && (
              <p>No destinations found.</p>
            )}
          </div>
        )}
      </section>

      <section className="insight-banner">
        <span className="eyebrow">TRAVELOS INTELLIGENCE</span>
        <h2>See where global tourism is heading.</h2>
        <p>
          A platform concept for discovering destinations,
          understanding tourism movements and identifying opportunities.
        </p>
        <a href="#destinations" className="primary-button">
          Explore the data →
        </a>
      </section>
    </div>
  );
}
