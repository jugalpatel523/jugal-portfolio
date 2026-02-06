import { site } from "@/lib/site";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-3xl font-semibold">Contact</h1>
        <p className="mt-4 text-gray-300">
          The fastest way to reach me is email or LinkedIn.
        </p>

        <div className="mt-8 rounded-xl border border-white/10 bg-white/5 p-6">
          <div className="space-y-3 text-gray-300">
            <p>
              <span className="text-white">Email:</span>{" "}
              <a className="underline" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </p>

            <p>
              <span className="text-white">LinkedIn:</span>{" "}
              <a
                className="underline"
                href={`https://www.linkedin.com/in/${site.linkedin}/`}
                target="_blank"
              >
                linkedin.com/in/{site.linkedin}
              </a>
            </p>

            <p>
              <span className="text-white">GitHub:</span>{" "}
              <a
                className="underline"
                href={`https://github.com/${site.github}`}
                target="_blank"
              >
                github.com/{site.github}
              </a>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
