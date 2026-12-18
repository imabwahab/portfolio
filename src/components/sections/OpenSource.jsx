import { useEffect, useState } from "react";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import { openSource } from "../../data/social-proof.js";
import { FadeIn, Section } from "./Section.jsx";

/** Live public GitHub numbers (official API, no auth). Falls back silently. */
function useGitHubProfile(user) {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`https://api.github.com/users/${user}`, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => data && setProfile(data))
      .catch(() => {});
    return () => controller.abort();
  }, [user]);

  return profile;
}

function OpenSource() {
  const profile = useGitHubProfile(openSource.githubUser);
  const profileUrl = `https://github.com/${openSource.githubUser}`;
  const stats = [
    { label: "Public repos", value: profile?.public_repos },
    { label: "Followers", value: profile?.followers },
    { label: "On GitHub since", value: profile?.created_at ? new Date(profile.created_at).getFullYear() : undefined },
  ];

  return (
    <Section id="open-source" label="Open source" title="Code in the open.">
      <div className="grid gap-3 lg:grid-cols-12">
        <FadeIn className="card flex flex-col justify-between p-6 md:p-7 lg:col-span-4">
          <div className="flex items-center gap-4">
            {profile?.avatar_url ? (
              <img src={profile.avatar_url} alt="" className="h-14 w-14 rounded-2xl" />
            ) : (
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-surface-2 text-2xl">
                <FiGithub aria-hidden="true" />
              </span>
            )}
            <div>
              <p className="font-semibold">@{openSource.githubUser}</p>
              <p className="text-sm text-muted">GitHub</p>
            </div>
          </div>
          <dl className="mt-8 grid grid-cols-3 gap-3">
            {stats.map((s) => (
              <div key={s.label}>
                <dd className="display text-3xl text-accent">{s.value ?? "—"}</dd>
                <dt className="mt-1 text-xs text-muted">{s.label}</dt>
              </div>
            ))}
          </dl>
          <a href={profileUrl} target="_blank" rel="noreferrer" className="btn btn-ghost mt-8 self-start">
            View profile <FiArrowUpRight aria-hidden="true" />
          </a>
        </FadeIn>

        <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-8">
          {openSource.repos.map((repo, i) => (
            <FadeIn as="li" key={repo.name} delay={0.06 * (i + 1)}>
              <a href={repo.url} target="_blank" rel="noreferrer" className="card group flex h-full flex-col p-6 md:p-7">
                <div className="flex items-center justify-between">
                  <FiGithub aria-hidden="true" className="text-xl text-muted" />
                  <FiArrowUpRight aria-hidden="true" className="text-muted transition-colors group-hover:text-accent" />
                </div>
                <h3 className="mt-6 font-mono text-lg">{repo.name}</h3>
                <p className="mt-2 leading-relaxed text-muted">{repo.description}</p>
                <p className="mt-auto flex items-center gap-2 pt-6 text-sm text-muted">
                  <span className="h-2.5 w-2.5 rounded-full bg-accent" aria-hidden="true" />
                  {repo.language}
                </p>
              </a>
            </FadeIn>
          ))}
        </ul>
      </div>
    </Section>
  );
}

export default OpenSource;
