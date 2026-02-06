import { site } from "@/lib/site";
import ProfileImage from "@/components/ProfileImage";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <div className="bg-grid">
        <section className="mx-auto flex max-w-5xl flex-col items-center px-6 py-24 text-center">
          <ProfileImage width={300} height={420} />

          <p className="mt-6 text-sm uppercase tracking-widest text-gray-400">
            {site.role}
          </p>

          <h1 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">
            Hi, I’m {site.name}.
            <br />
            I build scalable backend systems, AI-powered applications, and high-performance APIs.
          </h1>

          <p className="mt-6 max-w-2xl text-lg text-gray-300">
            Full-stack engineer with strong backend experience (Python, APIs,
            cloud) and modern frontend skills. I focus on performance,
            reliability, and maintainable systems.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a
              href={`https://github.com/${site.github}`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md border border-white/30 px-5 py-2 text-sm text-white hover:bg-white hover:text-black transition"
            >
              GitHub
            </a>

            <a
              href={`https://www.linkedin.com/in/${site.linkedin}/`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md border border-white/30 px-5 py-2 text-sm text-white hover:bg-white hover:text-black transition"
            >
              LinkedIn
            </a>

            <a
              href="public/Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md border border-white/30 px-5 py-2 text-sm text-white hover:bg-white hover:text-black transition"
            >
              Resume
            </a>

          </div>
        </section>
      </div>
    </main>
  )
}
