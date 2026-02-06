import Container from "@/components/container";
import ProfileImage from "@/components/ProfileImage";
import { features } from "process";

const workTimeline = [

  {
    title: "Software Engineer II",
    org: "Revenue Analytics Inc.",
    meta: "Atlanta, GA • 2021 – 2025",
    bullets: [
      "High-Scale Backend Architecture: Architected and developed scalable Python/Flask microservices powering a revenue optimization platform that processed high-volume operational and analytical data, enabling data-driven pricing, forecasting, and predictive decision-making for enterprise media clients.", 
      "API & Latency Optimization: Modernized data delivery by introducing GraphQL, implementing Redis caching strategies, and optimizing asynchronous request processing and data retrieval patterns, reducing database load by 40% and improving API latency by 20% while enabling low-latency access to frequently used analytical data in high-concurrency environments.",
      "Data Pipeline & Performance Engineering: Engineered high-throughput ETL pipelines and optimized complex SQL queries (PostgreSQL and SqlAlchemy), reducing query execution time by 30% via advanced indexing and partitioning strategies to support real-time analytics.",
      "AI/ML Model Integration Serving: Engineered the production inference layer for predictive demand forecasting models, wrapping Python-based ML algorithms (Scikit-Learn) into scalable Flask APIs to deliver real-time pricing recommendations.",
      "Cloud-Native & Event-Driven Systems: Developed cloud-native backend components on AWS using Lambda for event-driven data processing, S3 for scalable storage, and CloudWatch for monitoring, enabling scalable data ingestion and processing pipelines for large-scale datasets while improving system scalability and reducing infrastructure costs by 25%.", 
      "Reliability & CI/CD: Accelerated deployment cycles by 20% through a robust CI/CD pipeline (Jenkins) and automated testing framework (PyTest), ensuring data integrity for critical pricing algorithms.",
    ],
  },
  {
    title: "Software Developer",
    org: "e-Infotech IT Solution",
    meta: "India • 2018 – 2019",
    bullets: [
      "Core Algorithmic Development: Engineered complex data processing modules using Python (Pandas, NumPy), optimizing mathematical logic to increase calculation efficiency by 25% for predictive modeling tools.",
      "API Performance Tuning: Developed and optimized Django-based REST APIs, implementing efficient payload handling strategies that reduced server response times by 20% for web applications.",
      "End-to-End Delivery: Owned the full software lifecycle (SDLC) for key features, establishing automated testing (PyTest) and CI pipelines (Jenkins) that reduced critical production bugs by 40%.",
    ],
  },
];

const educationTimeline = [
  {
    degree: "Bachelor’s in Computer Engineering",
    school: "Gujarat Technological University",
    location: "Gujarat, India",
    years: "2015 – 2019",
  },
  {
    degree: "Master’s in Computer Science",
    school: "The University of Texas at Arlington",
    location: "Arlington, Texas, USA",
    years: "2019 – 2021",
  },
  {
    degree: "MBA in Information and Technology",
    school: "Campbellsville University",
    location: "Louisville, Kentucky, USA",
    years: "2024 – 2026",
  },
];

const skillGroups = [
  {
    label: "AI / ML",
    items: ["LLM fundamentals (tokenization, context windows, latency)", 
        "Prompt engineering (structured prompts, few-shot)", 
        "RAG pipelines (embeddings + retrieval)", 
        "Vector databases (FAISS / Pinecone)", 
        "LangChain (chains, retrievers, tools)", "Model inference via APIs (OpenAI)"],
  },
  {
    label: "Backend & APIs",
    items: ["Python", "FastAPI", "Flask", "REST APIs", "Async APIs (async/await)", "Auth (OAuth2, API keys)", "Redis (caching, rate limiting)"],
  },
  {
    label: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Angular", "JavaScript", "API-driven UIs (AI responses, streaming)"],
  },
  {
    label: "Data & Databases",
    items: ["SQL", "noSQL", "PostgreSQL", "ETL pipelines", "Dimensional modeling", "Data analysis (Pandas)", "Data visualization", "Feature preparation for ML", "Data validation & quality checks"],
  },
  {
    label: "Cloud & DevOps",
    items: ["AWS (EC2, Lambda, S3)", "Docker", "CI/CD", "Git", "CloudWatch", "Model deployment (API-based inference)", "Environment-based config (dev/stage/prod)"],
  },
  {
    label: "Testing & Automation",
    items: ["Jenkins", "Pytest", "Unit testing", "Integration testing"],
  },
  {
    label: "Other Tools & Technologies",
    items: ["Linux", "GitHub", "Postman", "VS Code", "Agile/Scrum"],
  },
];


function TimelineCard({
  title,
  org,
  meta,
  bullets,
}: {
  title: string;
  org: string;
  meta: string;
  bullets: string[];
}) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/5 p-6">
      <div className="flex flex-col gap-1">
        <h3 className="text-white font-semibold">{title}</h3>
        <p className="text-white/80">{org}</p>
        <p className="text-sm text-white/50">{meta}</p>
      </div>

      <ul className="mt-4 list-disc space-y-2 pl-5 text-white/70">
        {bullets.map((b) => (
          <li key={b}>{b}</li>
        ))}
      </ul>
    </div>
  );
}

function EducationCard({
  degree,
  school,
  location,
  years,
}: {
  degree: string;
  school: string;
  location: string;
  years: string;
}) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/5 p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-white font-semibold">{degree}</h3>
          <p className="mt-1 text-white/80">{school}</p>
          <p className="mt-2 text-sm text-white/60">{location}</p>
        </div>

        <span className="shrink-0 rounded-md border border-white/10 bg-black/40 px-3 py-1 text-sm text-white/70">
          {years}
        </span>
      </div>
    </div>
  );
}

<section className="mt-20">
  <h2 className="text-2xl font-semibold text-white">Skills</h2>

  <div className="mt-6 grid gap-6 md:grid-cols-2">
    {skillGroups.map((group) => (
      <div
        key={group.label}
        className="rounded-xl border border-white/10 bg-white/5 p-6"
      >
        <h3 className="font-semibold text-white">{group.label}</h3>

        <div className="mt-4 flex flex-wrap gap-2">
          {group.items.map((skill) => (
            <span
              key={skill}
              className="rounded-md border border-white/10 px-3 py-1 text-sm text-white/70"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    ))}
  </div>
</section>



export default function AboutPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <div className="bg-grid">
        <Container>
          <div className="py-16">
            {/* Header / Intro */}
            <section className="grid grid-cols-1 gap-10 md:grid-cols-2 md:items-start">
              <div className="flex justify-center md:justify-start">
                <ProfileImage width={340} height={460} />
              </div>

              <div>
                <h1 className="text-4xl font-bold tracking-tight">About</h1>
                <p className="mt-5 text-white/70 leading-relaxed">
                  I’m Jugal Patel, a Software Engineer with over five years of experience building scalable backend systems, AI-enabled applications, and modern full-stack platforms. My work focuses on designing reliable, high-performance architectures that power data-driven products, intelligent workflows, and enterprise-scale applications. I specialize in backend and API development using Python and cloud-native technologies, with a strong emphasis on scalability, performance, and clean system design. 
                </p>

                <p className="mt-4 text-white/70 leading-relaxed">
                In my professional experience, I have developed backend services and data-intensive platforms that process large volumes of operational and analytical data to support real-time decision-making. At Revenue Analytics, I contributed to a revenue optimization platform used by enterprise clients, building microservices, optimizing data pipelines, and developing systems that enabled predictive analytics and automated pricing workflows.
                </p>

                <p className="mt-4 text-white/70 leading-relaxed">
                  Alongside backend engineering, I focus on building AI-powered systems that extend beyond basic integrations. My recent work includes developing LLM-driven applications and AI agent platforms with tool orchestration, memory, and structured execution workflows. I am particularly interested in the intersection of backend infrastructure and AI, where scalable systems enable intelligent automation and reliable AI-driven experiences.
                </p>

                <p className="mt-4 text-white/70 leading-relaxed">
                  As a full-stack engineer, I enjoy building complete solutions from backend architecture to user-facing applications, ensuring performance and maintainability across the entire stack. With a Master’s degree in Computer Science and ongoing MBA studies in Information Technology, I combine technical depth with product and business understanding to build systems that are both technically robust and aligned with real-world impact.
                </p>

                {/* CTA */}
                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href="public/Resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-md bg-white px-5 py-2 text-sm font-medium text-black hover:bg-gray-200 transition"
                  >
                    Open Resume
                  </a>
                  <a
                    href="/projects"
                    className="rounded-md border border-white/20 px-5 py-2 text-sm text-white hover:bg-white hover:text-black transition"
                  >
                    View Projects
                  </a>
                </div>
              </div>
            </section>

            {/* Work Timeline */}
            <section className="mt-16">
              <h2 className="text-2xl font-semibold">Work Experience</h2>
              <p className="mt-3 max-w-3xl text-white/60">
                A quick timeline of roles and the kind of work I’ve delivered across backend,
                data systems, and product engineering.
              </p>

              <div className="mt-8 grid gap-6">
                {workTimeline.map((w) => (
                  <TimelineCard
                    key={w.title}
                    title={w.title}
                    org={w.org}
                    meta={w.meta}
                    bullets={w.bullets}
                  />
                ))}
              </div>
            </section>

            {/* Education */}
            <section className="mt-16">
            <h2 className="text-2xl font-semibold text-white">Education</h2>

            <div className="mt-6 grid gap-6 md:grid-cols-2">
                {educationTimeline.map((e) => (
                <EducationCard
                    key={e.degree}
                    degree={e.degree}
                    school={e.school}
                    location={e.location}
                    years={e.years}
                />
                ))}
            </div>
            </section>


            {/* Skills */}
            <section className="mt-16">
              <h2 className="text-2xl font-semibold">Skills</h2>
              <p className="mt-3 max-w-3xl text-white/60">
                Tools and technologies I’m comfortable shipping production work with.
              </p>

              <div className="mt-8 grid gap-6 md:grid-cols-2">
                {skillGroups.map((g) => (
                  <div
                    key={g.label}
                    className="rounded-xl border border-white/10 bg-white/5 p-6"
                  >
                    <h3 className="text-white font-semibold">{g.label}</h3>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {g.items.map((s) => (
                        <span
                          key={s}
                          className="rounded-md border border-white/10 px-3 py-1 text-sm text-white/70"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Closing */}
            <section className="mt-16">
              <div className="rounded-xl border border-white/10 bg-white/5 p-6">
                <h2 className="text-xl font-semibold">What I’m looking for</h2>
                <p className="mt-3 text-white/70">
                  I’m currently open to backend or full-stack software engineering roles where I
                  can work on scalable systems, contribute to product impact, and continue growing
                  as an engineer.
                </p>
              </div>
            </section>
          </div>
        </Container>
      </div>
    </main>
  );
}
