import { Footer } from "@/components/footer";
import { Nav } from "@/components/nav";
import { SignupForm } from "@/components/signup";
import { Container, Label } from "@/components/ui";
import { site } from "@/lib/site";

// Pre-launch page: a short introduction and the mailing list. The install command
// (components/install.tsx) and the full page's sections still live in components/.

const points = [
  [
    "Agents that work together",
    "A lead briefs the builders and answers their questions. A fresh reviewer checks every change before the pull request is opened. You only hear about what needs you.",
  ],
  [
    "Your harness stays the cockpit",
    "Keep working hands on in the coding agent you already use. When something can be done without you, your agent hands it to the software factory behind it, and you carry on.",
  ],
  [
    "On your own infra, sandboxed",
    "Skelcrew runs on your own machine. Every builder works in its own clone and sandbox, and never sees your GitHub token.",
  ],
  [
    "Not built for one harness",
    "Claude Code is supported first, on the subscription you already pay for. More harnesses follow.",
  ],
];

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Container className="pt-20 pb-20 md:pt-32 md:pb-32">
          <Label className="mb-8">Launching December 2026</Label>
          <h1 className="mb-8 max-w-[15ch] text-[clamp(44px,6.6vw,96px)] font-semibold leading-[0.98] tracking-[-0.045em]">
            Your own team of AI{"\u00a0"}agents that build, test and ship code.
          </h1>
          <p className="mb-10 max-w-150 text-[clamp(18px,1.9vw,22px)] leading-normal text-fg-2">
            Skelcrew is an open source runtime that puts builders, reviewers and a lead behind the
            coding agent you already use. Each builder works in its own sandbox, on your own
            machine. You decide what merges.
          </p>
          <SignupForm id="email-top" button="Tell me when it's out" />
          <p className="mt-4 text-sm text-muted">
            I'll email you when Skelcrew launches. No newsletter.
          </p>

          <ul className="mt-20 grid gap-6 border-t border-line pt-10 md:mt-28 md:grid-cols-2 md:gap-x-16 md:gap-y-12 lg:grid-cols-4 lg:gap-x-10">
            {points.map(([title, text]) => (
              <li key={title}>
                <p className="mb-2 font-medium text-fg">{title}</p>
                <p className="text-fg-2 leading-relaxed">{text}</p>
              </li>
            ))}
          </ul>

          <p className="mt-16 max-w-150 text-fg-2 leading-relaxed">
            Free and open source. Built in public by{" "}
            <a
              href={site.author.linkedin}
              rel="me"
              className="text-fg underline underline-offset-4"
            >
              {site.author.name}
            </a>{" "}
            in Denmark. Questions?{" "}
            <a href={`mailto:${site.email}`} className="text-fg underline underline-offset-4">
              {site.email}
            </a>
          </p>
        </Container>
      </main>
      <Footer />
    </>
  );
}
