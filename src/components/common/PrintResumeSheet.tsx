import { portfolioData } from '@/data/portfolio';

export function PrintResumeSheet() {
  return (
    <aside className="print-only-sheet" aria-hidden="true">
      <div
        style={{
          borderBottom: '1.5pt solid #C5A276',
          paddingBottom: '8pt',
          marginBottom: '10pt',
        }}
      >
        <p style={{ fontSize: '22pt', fontWeight: 600, margin: 0 }}>
          {portfolioData.brand.name}
        </p>
        <p style={{ fontSize: '11pt', color: '#45284F', margin: '2pt 0 4pt' }}>
          {portfolioData.brand.title} · Computer Science &amp; Engineering
        </p>
        <p style={{ fontSize: '8.8pt', color: '#4A4252', margin: 0 }}>
          {portfolioData.brand.location} · {portfolioData.brand.email} ·{' '}
          linkedin.com/in/saniyashaik2006 · github.com/shaiksaniya36525
        </p>
      </div>

      <div className="print-section">
        <h2
          style={{
            fontSize: '9pt',
            textTransform: 'uppercase',
            letterSpacing: '0.12em',
            color: '#45284F',
            borderBottom: '0.75pt solid #E9E1EA',
            paddingBottom: '2pt',
            marginBottom: '5pt',
          }}
        >
          About
        </h2>
        <p style={{ fontSize: '9.5pt', margin: 0 }}>
          {portfolioData.about.paragraphs.join(' ')}
        </p>
      </div>

      <div className="print-section">
        <h2
          style={{
            fontSize: '9pt',
            textTransform: 'uppercase',
            letterSpacing: '0.12em',
            color: '#45284F',
            borderBottom: '0.75pt solid #E9E1EA',
            paddingBottom: '2pt',
            marginBottom: '5pt',
          }}
        >
          Education
        </h2>
        {portfolioData.education.map((edu) => (
          <div key={edu.id}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <strong>
                {edu.degree} — {edu.specialization}
              </strong>
              <span>CGPA: {edu.cgpa}</span>
            </div>
            <div>
              {edu.institution}, {edu.location}
            </div>
            <div style={{ marginTop: '2pt' }}>
              Achievement: {edu.achievementDetail}
            </div>
          </div>
        ))}
      </div>

      <div className="print-section">
        <h2
          style={{
            fontSize: '9pt',
            textTransform: 'uppercase',
            letterSpacing: '0.12em',
            color: '#45284F',
            borderBottom: '0.75pt solid #E9E1EA',
            paddingBottom: '2pt',
            marginBottom: '5pt',
          }}
        >
          Selected Projects
        </h2>
        {portfolioData.projects.map((proj) => (
          <div key={proj.id} style={{ marginBottom: '6pt' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <strong>
                {proj.title} ({proj.category})
              </strong>
              <span>{proj.technologies.join(' · ')}</span>
            </div>
            <div>{proj.summary}</div>
            <div>Features: {proj.features.join(', ')}</div>
            {proj.liveUrl && <div>Live: {proj.liveUrl}</div>}
          </div>
        ))}
      </div>

      <div className="print-section">
        <h2
          style={{
            fontSize: '9pt',
            textTransform: 'uppercase',
            letterSpacing: '0.12em',
            color: '#45284F',
            borderBottom: '0.75pt solid #E9E1EA',
            paddingBottom: '2pt',
            marginBottom: '5pt',
          }}
        >
          Technical Toolkit
        </h2>
        {portfolioData.skillCategories
          .filter((cat) => cat.id !== 'all')
          .map((cat) => {
            const list = portfolioData.skills
              .filter((s) => s.category === cat.id)
              .map((s) => (s.qualifier ? `${s.name} (${s.qualifier})` : s.name));
            return (
              <div key={cat.id} style={{ marginBottom: '2pt' }}>
                <strong>{cat.label}:</strong> {list.join(', ')}
              </div>
            );
          })}
      </div>

      <div className="print-section">
        <h2
          style={{
            fontSize: '9pt',
            textTransform: 'uppercase',
            letterSpacing: '0.12em',
            color: '#45284F',
            borderBottom: '0.75pt solid #E9E1EA',
            paddingBottom: '2pt',
            marginBottom: '5pt',
          }}
        >
          Certifications &amp; Hackathons
        </h2>
        {portfolioData.certifications.map((c) => (
          <div key={c.id} style={{ marginBottom: '2pt' }}>
            <strong>{c.title}</strong> — {c.issuer} ({c.dateOrDuration}
            {c.score ? `, Score: ${c.score}` : ''}
            {c.recognition ? ` · ${c.recognition}` : ''})
          </div>
        ))}
        {portfolioData.hackathons.map((h) => (
          <div key={h.id} style={{ marginBottom: '2pt' }}>
            <strong>{h.title}</strong> ({h.categoryOrTheme}) — {h.organizer} ·{' '}
            {h.date}
          </div>
        ))}
      </div>

      <div className="print-section">
        <strong>Languages:</strong> {portfolioData.contact.languages.join(', ')}{' '}
        · <strong>Interests:</strong> {portfolioData.about.interests.join(', ')}
      </div>
    </aside>
  );
}
