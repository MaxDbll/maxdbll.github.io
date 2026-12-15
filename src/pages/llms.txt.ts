// /llms.txt : présentation du site pour les LLM (format https://llmstxt.org), générée depuis src/data/projets.ts
import type { APIRoute } from 'astro';
import { projets } from '../data/projets';

export const GET: APIRoute = ({ site }) => {
  const base = (site?.href ?? 'https://maxdbll.github.io/').replace(/\/$/, '');

  const projetsMd = projets
    .map((p) => {
      const details = [
        `technos : ${p.tags.join(', ')}`,
        `plateformes : ${p.plateformes.join(', ')}`,
        p.statut && `statut : ${p.statut}`,
        ...p.liens.map((l) => `${l.role ?? (l.url.includes('github.com') ? 'code' : 'site')} : ${l.url}`),
        p.contributeurs?.length && `contributeurs : ${p.contributeurs.map((c) => c.nom).join(', ')}`,
      ].filter(Boolean);
      return `- [${p.nom}](${base}/projets/${p.slug}/): ${p.resume} (${details.join(' ; ')})`;
    })
    .join('\n');

  const contenu = `# Maxence Duboille

> Portfolio de Maxence Duboille, concepteur et développeur d'applications mobiles, PC et web. ERP le jour, projets passion le soir, souvent autour du café de spécialité ou des jeux. Site en français.

## Projets

${projetsMd}

## Contact

- [Email](mailto:maxence.duboille@ik.me)
- [GitHub](https://github.com/MaxDbll)
- [LinkedIn](https://fr.linkedin.com/in/maxence-duboille-26718712a)

## Optional

- [CV (PDF)](${base}/${encodeURI('CV Maxence Duboille.pdf')})
- [Accueil](${base}/)
`;

  return new Response(contenu, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
