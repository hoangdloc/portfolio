const profiles = [
  { name: "linkedin", url: process.env.NEXT_PUBLIC_LINKEDIN_URL },
  { name: "github", url: process.env.NEXT_PUBLIC_GITHUB_URL },
  { name: "facebook", url: process.env.NEXT_PUBLIC_FACEBOOK_URL },
  { name: "instagram", url: process.env.NEXT_PUBLIC_INSTAGRAM_URL },
] as const;

function profileUrl(value: string | undefined, domain: string) {
  if (!value) return undefined;

  try {
    const url = new URL(value);
    if (
      url.protocol === "https:" &&
      !url.username &&
      !url.password &&
      !url.port &&
      (url.hostname === domain || url.hostname === `www.${domain}`)
    ) {
      return url.href;
    }
  } catch {
    // Treat malformed links like missing ones.
  }
  return undefined;
}

export const socialProfiles = profiles.map(({ name, url }) => ({
  name,
  url: profileUrl(url, `${name}.com`),
}));
