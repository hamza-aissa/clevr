const members = [
  {
    "name": "Chedly Omrane",
    "role": "Fondateur · Direction",
    "description": "Relie la stratégie, le tournage et le montage, en gardant un lien direct avec chaque client."
  },
  {
    "name": "Hamza Aissa",
    "role": "Développement",
    "description": "Le développement au service des idées et des expériences digitales."
  },
  {
    "name": "Hichem Oulmou",
    "role": "Montage · Éditorial",
    "description": "Le rythme et la narration qui donnent leur force aux images."
  },
  {
    "name": "Yassine Ghaoui",
    "role": "Réalisation · Vidéo",
    "description": "Le regard derrière la caméra, du cadre à la lumière."
  },
  {
    "name": "Hamza Ben Chaabene",
    "role": "Direction artistique · Graphisme",
    "description": "Les formes, les couleurs et les détails qui donnent vie aux marques."
  }
];

export default function Team() {
  return (
    <section aria-labelledby="crew-title" className="clevr-team relative [background:var(--surface)] text-foreground overflow-hidden" id="team">
      <div className="crew-container max-w-[1200px] relative m-[auto]">
        <header className="crew-heading [&_h2>span]:block [&_h2>span]:text-green text-left [&_h2]:tracking-[-.06em]">
          <p className="crew-eyebrow font-bold mb-[20px] text-green text-[11px] tracking-[.14em]">Les personnes derrière les projets</p>
          <h2 id="crew-title">Une équipe à taille humaine.<span>Des idées qui voient grand.</span></h2>
          <p className="crew-intro max-w-[672px] mt-[18px] mb-0 text-muted mx-[0]">Des regards complémentaires. Une même implication, de la première idée au dernier détail.</p>
        </header>
        <div className="crew-grid [.clevr-team_&]:grid">
          {members.map(member => (
            <article className="crew-card crew-card-text [.clevr-team_&]:relative [.clevr-team_&]:[will-change:auto] [.clevr-team_&]:min-h-0 [.clevr-team_&]:flex [.clevr-team_&]:flex-col [.clevr-team_&]:justify-start narrow:[.clevr-team_&]:max-w-[340px] narrow:[.clevr-team_&]:mx-[auto] [.clevr-team_&:hover]:z-[2] [.clevr-team_&:hover]:min-h-0 [.clevr-team_&:hover]:[will-change:auto] min-h-[180px] flex flex-col justify-center narrow:min-h-[160px] [.clevr-team_&:nth-child(odd)]:min-h-0 [.clevr-team_&:nth-child(odd)]:[will-change:auto] [.clevr-team_&:nth-child(even)]:min-h-0 [.clevr-team_&:nth-child(even)]:[will-change:auto] [.clevr-team_&:nth-child(4)]:min-h-0 [.clevr-team_&:nth-child(5)]:min-h-0" key={member.name}>
              <h3 className="crew-name [.clevr-team_&]:mt-[1rem] [.clevr-team_&]:font-bold [.clevr-team_&]:text-[color:hsl(var(--foreground))] [.clevr-team_&]:text-[16px] [.clevr-team_&]:tracking-0 [.clevr-team_&]:leading-[1.5] [.clevr-team_.crew-card-text_&]:mt-0 [.clevr-team_.crew-card-text_&]:mb-[8px] [.clevr-team_.crew-card-text_&]:text-[24px] [.clevr-team_.crew-card-text_&]:font-medium [.clevr-team_.crew-card-text_&]:tracking-[-.045em] [.clevr-team_.crew-card-text_&]:mx-[0]">{member.name}</h3>
              <p className="crew-role [.clevr-team_&]:text-[0.8rem] [.clevr-team_&]:text-[color:hsl(var(--muted-foreground))] [.clevr-team_&]:mt-[0.2rem] [.clevr-team_.crew-card-text_&]:text-green [.clevr-team_.crew-card-text_&]:text-[14px] [.clevr-team_.crew-card-text_&]:font-semibold [.clevr-team_.crew-card-text_&]:tracking-[.12em] [.clevr-team_.crew-card-text_&]:uppercase [.clevr-team_.crew-card-text_&]:m-[0]">{member.role}</p>
              <p className="crew-line [.clevr-team_&]:mt-[0.65rem] [.clevr-team_&]:text-[length:var(--copy-size)] [.clevr-team_&]:leading-[1.5] [.clevr-team_&]:text-[color:hsl(var(--muted-foreground)_/_0.85)] [.clevr-team_.crew-card-text_&]:max-w-[340px] [.clevr-team_.crew-card-text_&]:mt-[17px] [.clevr-team_.crew-card-text_&]:mb-0 [.clevr-team_.crew-card-text_&]:text-muted [.clevr-team_.crew-card-text_&]:text-[length:var(--copy-size)] [.clevr-team_.crew-card-text_&]:leading-[1.6] [.clevr-team_.crew-card-text_&]:mx-[0]">{member.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
