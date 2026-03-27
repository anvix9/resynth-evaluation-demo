# ReSynth Evaluation Portal

Interactive evaluation portal for the paper **"How Psychological Learning Paradigms Shaped and Constrained Artificial Intelligence"**.

📄 **Paper**: [arXiv:2603.18203](https://arxiv.org/abs/2603.18203)  
🔬 **Status**: Preprint (v2, March 22 2026) · CC BY 4.0  
🏛️ **Venue**: Submitted to ICSSH 2026

## Authors

- **Alex Anvi Eponon**\* — CIC-IPN, Mexico City
- **Ildar Batyrshin** — CIC-IPN, Mexico City
- **Christian E. Maldonado-Sifuentes** — CIC-IPN, Mexico City
- **Grigori Sidorov** — CIC-IPN, Mexico City

\*Corresponding author: aeponon2023@cic.ipn.mx

## About the paper

The paper argues that the dominant AI paradigms — reinforcement learning, deep learning, and integrative approaches — inherited structural limitations from the psychological learning theories that inspired them (behaviorism, cognitivism, and constructivism, respectively). It further examines a cross-cultural divergence in the interpretation of rote learning, introduces **ReSynth**, a trimodular conceptual framework separating reasoning (Intellect), purpose (Identity), and knowledge (Memory) as architecturally independent components, and draws on Aizawa's systematicity critique to argue that these inherited limitations are structural, not superficial.

### Key contributions

1. **Genealogy with precision** — Traces psychology → AI identifying specific assumptions carried forward and specific limitations inherited
2. **Cross-cultural bridge** — Eastern rote learning as structured pre-learning phase, a novel connection to modular AI architecture
3. **Systematicity argument** — Aizawa's P\* applied to CoT, RAG, RLHF as auxiliary hypotheses
4. **ReSynth framework** — Trimodular separation where adaptability is a consequence of design, not a correction

## About this demo

This repository contains an interactive evaluation portal built in React that provides:

- **Paper overview** — Metric cards, central thesis, fourfold contribution structure
- **Psychology → AI genealogy** — Expandable cards for each of the four paradigms with inherited strengths and limitations
- **Rote learning reappraisal** — Western vs. Eastern views with interactive five-phase cycle stepper mapped to ReSynth components
- **Structural diagnosis** — Entanglement problem visualization, Aizawa's P\* diagnosis, correction techniques classified
- **ReSynth framework** — Interactive trimodule explorer (Intellect δ,ρ,A / Identity I / Memory) with empirical support
- **Ptolemaic objection** — Fig. 3 side-by-side: Connectionism's P\* approach vs. ReSynth's closed algebra (E vs. P\* distinction)
- **Interactive scoring** — Six evaluation criteria with real-time composite scoring and distribution visualization

## Getting started

### Prerequisites

- Node.js ≥ 18
- npm or yarn

### Installation

```bash
git clone https://github.com/YOUR_USERNAME/resynth-evaluation-portal.git
cd resynth-evaluation-portal
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build

```bash
npm run build
```

The production build will be in the `dist/` directory, ready for deployment to GitHub Pages, Vercel, Netlify, or any static host.

### Deploy to GitHub Pages

```bash
npm run build
npx gh-pages -d dist
```

## Tech stack

- **React 18** — UI framework
- **Vite** — Build tool
- **CSS Variables** — Theming (light/dark mode support)
- No external UI libraries — lightweight, self-contained

## Project structure

```
resynth-evaluation-portal/
├── public/
│   └── index.html
├── src/
│   ├── App.jsx          # Main portal component (all sections)
│   └── main.jsx         # React entry point
├── package.json
├── vite.config.js
├── CITATION.cff
├── LICENSE
└── README.md
```

## Citation

If you use this work, please cite:

```bibtex
@article{eponon2026psychological,
  title={How Psychological Learning Paradigms Shaped and Constrained Artificial Intelligence},
  author={Eponon, Alex Anvi and Batyrshin, Ildar and Maldonado-Sifuentes, Christian E. and Sidorov, Grigori},
  journal={arXiv preprint arXiv:2603.18203},
  year={2026},
  url={https://arxiv.org/abs/2603.18203}
}
```

## License

- **Paper**: [CC BY 4.0](http://creativecommons.org/licenses/by/4.0/)
- **Code**: [MIT License](./LICENSE)

## Acknowledgments

This work was partially supported by CONACYT Mexico (grant A1-S47854), the Secretaría de Investigación y Posgrado of IPN (grant 20250738), and the Microsoft Latin America PhD Award. Computing resources were provided through the Plataforma de Aprendizaje Profundo para Tecnologías del Lenguaje of the Laboratorio de Supercómputo, INAOE, Mexico.
