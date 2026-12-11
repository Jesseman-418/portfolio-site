const github = "https://github.com/Jesseman-418";
const projects = [
  ["Document question answering", "Retrieval-augmented generation", "Built a local RAG pipeline that indexes PDFs and text files. Each query returns ranked passages with source citations, so readers can check the evidence behind an answer.", "Python · FAISS · Sentence Transformers · Streamlit", "docqa-ai"],
  ["Predictive maintenance", "Machine learning systems", "Trained a failure-risk model on machine sensor readings. Built a FastAPI scoring endpoint, held out records in order for evaluation and added feature-drift checks.", "Python · FastAPI · Model evaluation · Feature drift", "predictive-maintenance-ml"],
  ["Data-cleaning environment", "Agent evaluation", "Built an OpenEnv task where an agent repairs inconsistent fields and flags duplicate customer records. A grader scores the resulting table across three difficulty levels.", "OpenEnv · Reinforcement learning · Docker", "data-cleaning-env"],
  ["Support ticket routing", "Natural language processing", "Compared a majority baseline with a TF-IDF and logistic regression classifier. Evaluated performance per intent and routed low-confidence predictions to human review.", "NLP · TF-IDF · Logistic regression · FastAPI", "support-ticket-routing"],
  ["Adversarial model robustness", "Machine learning research", "Studied how training changes a classifier’s behaviour on perturbed MNIST images. Evaluated clean accuracy, adversarial accuracy and performance differences across classes.", "TensorFlow · Deep learning · Multi-agent reinforcement learning", "adversarial-marl-defense"],
];
function Contours() {
  // Project a sampled torus into two dimensions for the hero illustration.
  const rings = Array.from({length:68}, (_, i) => {
    const u = i * Math.PI / 34;
    const points = Array.from({length:81}, (_, j) => {
      const v = j * Math.PI / 40;
      const radius = 118 + 47 * Math.cos(v) + 14 * Math.sin(3*u);
      const x = radius * Math.cos(u), y = radius * Math.sin(u), z = 47 * Math.sin(v);
      return [(240+x*.94+y*.26).toFixed(2),(195+y*.52-x*.33+z*.95).toFixed(2)].join(",");
    });
    return <polyline key={i} points={points.join(" ")} fill="none" stroke={i<34?"#bfea96":"#79a687"} strokeWidth="1.15"/>;
  });
  return <figure className="visual"><svg viewBox="0 0 480 360" aria-hidden="true">{rings}</svg><figcaption>Parametric study · projected surface</figcaption></figure>;
}
export default function Home(){
 return <><a className="skip" href="#main">Skip to content</a><header><a href="#main" aria-label="Jesseman home"><strong>Jesseman.</strong></a><nav aria-label="Main navigation"><a href="#projects">Projects</a><a href="#experience">Experience</a><a href="#contact">Contact</a></nav></header>
 <main id="main"><section className="intro"><div><span className="label">Applied AI &amp; Machine Learning Engineer</span><h1>Jesseman <em>Devamirtham N.</em></h1><p>I build retrieval systems that cite their sources and machine learning services that know when to defer to a person. Based in Chennai, India.</p><div className="actions"><a className="primary" href="#projects">Explore projects ↓</a><a href={github}>GitHub ↗</a></div></div><Contours/></section>
 <section className="section" id="projects"><small>Implementation &amp; evaluation</small><h2>Selected projects</h2><div className="projects">{projects.map(([name,area,description,stack,slug])=><article className="project" key={slug}><small>{area}</small><h3>{name}</h3><p>{description}</p><p className="tags">{stack}</p><a href={github+"/"+slug} aria-label={"View "+name+" repository"}>View repository ↗</a>{slug==="data-cleaning-env"&&<a href="https://jesse1811-data-cleaning-env.hf.space/web/">Try the environment ↗</a>}</article>)}</div></section>
 <section className="section bio" id="experience"><div><small>Background</small><h2>Experience &amp; research</h2></div><div><article className="entry"><small>Hyundai Motor India · Engineering internship</small><h3>Manufacturing data analysis</h3><p>Analysed robot-welding sensor data and built a dashboard to help the team review data quality for an ISO audit.</p></article><article className="entry"><small>Meridius · Founder</small><h3>Web design and delivery</h3><p>I turn business requirements into working website prototypes and own implementation, deployment and handoff.</p></article><article className="entry"><small>IEEE publication · 2024</small><h3>Location-based contact tracing</h3><p>Co-authored “Leveraging Location Data for Enhanced Contact Tracing in Educational Settings,” investigating spatial nearest-neighbour search on timestamped student locations.</p><a href={github+"/Contact-Tracing-using-Ball-tree-Algorithm"}>Explore the BallTree implementation ↗</a></article><article className="entry"><small>VIT Chennai · 2022–2026</small><h3>B.Tech in Computer Science and Engineering</h3><p>Specialisation in Artificial Intelligence and Robotics.</p></article></div></section></main>
 <footer id="contact"><small>Contact</small><h2>Let’s work together.</h2><p>I’m interested in Applied AI Engineer and Machine Learning Engineer roles focused on retrieval, model evaluation and deployment.</p><div className="actions"><a className="primary" href="mailto:njessemandevamirtham@gmail.com">Email Jesseman ↗</a><a href="https://www.linkedin.com/in/njd-jesse/">LinkedIn ↗</a><a href={github}>GitHub ↗</a></div></footer></>;
}