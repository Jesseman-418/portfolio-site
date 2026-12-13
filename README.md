# Jesseman Devamirtham N.

**Applied AI & Machine Learning Engineer · Chennai, India**

[Visit my portfolio](https://jesseman-dev.vercel.app/) · [Read my IEEE paper](https://doi.org/10.1109/ICNWC60771.2024.10537381) · [Connect on LinkedIn](https://www.linkedin.com/in/njd-jesse/)

I started in full-stack development and now focus on applied AI. I build document search tools that cite their sources, test how well agents clean messy data, and use my background in APIs and interfaces to make those systems usable.

## Selected AI projects

| [DocQA](https://github.com/Jesseman-418/docqa-ai) | [Predictive maintenance](https://github.com/Jesseman-418/predictive-maintenance-ml) |
| --- | --- |
| [![DocQA illustration of a book being scanned](public/portfolio/media/shot-0.webp)](https://github.com/Jesseman-418/docqa-ai) | [![Predictive maintenance illustration of a robot inspecting a turbine](public/portfolio/media/shot-1.webp)](https://github.com/Jesseman-418/predictive-maintenance-ml) |
| **Retrieval-augmented generation** · Search PDFs and text files with Sentence Transformers and FAISS, then check the passages behind each answer. | **ML deployment** · Serve failure-risk predictions through FastAPI, evaluate on later time periods and monitor changes in input data. |
| **[Data cleaning environment](https://github.com/Jesseman-418/data-cleaning-env)** | **[Adversarial robustness](https://github.com/Jesseman-418/adversarial-marl-defense)** |
| [![A robotic gripper sorting data cubes](public/portfolio/media/shot-2.webp)](https://github.com/Jesseman-418/data-cleaning-env) | [![A handwritten digit breaking into pixels](public/portfolio/media/shot-4.webp)](https://github.com/Jesseman-418/adversarial-marl-defense) |
| **Agent evaluation** · Measure how well an agent repairs messy records across three levels of difficulty in OpenEnv. [Try the environment](https://jesse1811-data-cleaning-env.hf.space/web/) | **Multi-agent reinforcement learning** · Study how cooperative agents affect MNIST classification accuracy under FGSM and PGD perturbations. |

## More work

- [ApplyPilot](https://github.com/Jesseman-418/applypilot-ai-agent) matches job requirements to past projects and helps applicants draft outreach they can review and edit. The preview works without a model. An optional AI mode uses tool calling to check project evidence.
- [ShadowOS](https://github.com/Jesseman-418/ShadowOS) coordinates five agents to find creators, research their work, draft and send personalised emails, and analyse replies.
- [Ticket routing](https://github.com/Jesseman-418/support-ticket-routing) classifies support requests using TF-IDF and logistic regression behind a FastAPI endpoint.
- [Webhook Studio](https://github.com/Jesseman-418/webhook-studio) signs events, retries failed deliveries and records each attempt using Go and TypeScript.
- [Contact tracing](https://github.com/Jesseman-418/Contact-Tracing-using-Ball-tree-Algorithm) uses BallTree nearest-neighbour search to identify close contacts in time-stamped campus location data. I co-authored the [IEEE ICNWC 2024 paper](https://doi.org/10.1109/ICNWC60771.2024.10537381).
- [Obelisk](https://github.com/Jesseman-418/obelisk-by-meridius) is an interactive website concept with case studies, a pricing comparison and a guided consultation form. [View the demo](https://obelisk-by-meridius.vercel.app/)

## Background

I founded [Meridius](https://meridius.shop/) to provide AI services and workflow automation for local contractors. That includes organising enquiries, scheduling follow-ups and connecting website forms to the tools a team already uses.

During my **2025 engineering internship at Hyundai Motor India**, I analysed welding robot sensor data and built a dashboard for ISO audit preparation. I graduated from VIT Chennai in 2026 with a B.Tech in Computer Science and Engineering specialising in AI and Robotics.

### Campus leadership

At the VIT Chennai Sports Club, I progressed from marketing team member to **Marketing Lead** and then **Club Executive** in my final year. I helped organise the E-Summit, hackathons, sports tournaments and cultural events. At VOYAGE 2024, I led marketing and crowd management.

## Running the portfolio

From the repository root, install the locked dependencies and start Next.js.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Run `npm run build` to check a production build. The portfolio homepage needs no API keys.

[Next.js routing](next.config.mjs) serves [the portfolio HTML](public/portfolio/index.html) at `/`. The [stylesheet](public/portfolio/style.css) defines the Blaugrana palette and motion. The [JavaScript](public/portfolio/effects.js) contains the project data, skills and canvas effects. [Portfolio Labs](portfolio-labs/README.md) is a separate application.

The same URL serves phones, tablets and desktops. Swipe either project row on a phone and tap a card for its description, tools, source code and any live demo or paper. On desktop, hover or focus a project to pause both rows and reveal its links. Reduced-motion preferences start the gallery paused. Desktop browsers use a native FC Barcelona crest cursor with a standard hand on links and buttons. [Streamed preview mode](https://jesseman-dev.vercel.app/?cursor=stream) draws the pointer inside the page for remote viewers.

## Credits

The crest belongs to FC Barcelona. This is a personal fan-inspired design with no club affiliation. Technology icons come from [Devicon](https://devicon.dev/). The project covers are AI-generated illustrations.
