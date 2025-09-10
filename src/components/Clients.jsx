import React from 'react'

const clients = [
  { id: 'c1', name: 'Acme Motors', url: 'https://www.youtube.com/@bmw', platform: 'YouTube' },
  { id: 'c2', name: 'SkyTravel', url: 'https://vimeo.com/channels/staffpicks', platform: 'Vimeo' },
  { id: 'c3', name: 'DailyTech', url: 'https://www.youtube.com/@verge', platform: 'YouTube' },
]

export function Clients() {
  return (
    <section id="clients" className="clients" aria-label="Client Channels">
      <div className="container">
        <header className="section-header">
          <h2>Client Channels</h2>
          <p>Some of the brands and creators I’ve edited for.</p>
        </header>
        <ul className="client-list">
          {clients.map(c => (
            <li key={c.id} className="client-item">
              <a href={c.url} target="_blank" rel="noreferrer" className="client-link">
                <span className="client-name">{c.name}</span>
                <span className="client-platform">{c.platform}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}


