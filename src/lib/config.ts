function cleanPublicValue(value?: string) {
  return value?.trim().replace(/^['"]|['"]$/g, '') ?? '';
}

const config = {
  github: cleanPublicValue(process.env.NEXT_PUBLIC_GITHUB_LINK),
  linkedin: cleanPublicValue(process.env.NEXT_PUBLIC_LINKEDIN_LINK),
  resume: cleanPublicValue(process.env.NEXT_PUBLIC_RESUME_LINK),
  project1Github: cleanPublicValue(process.env.NEXT_PUBLIC_PROJECT_1_GITHUB),
  project2Github: cleanPublicValue(process.env.NEXT_PUBLIC_PROJECT_2_GITHUB),
  project2Live: cleanPublicValue(process.env.NEXT_PUBLIC_PROJECT_2_LIVE),
  knovator: cleanPublicValue(process.env.NEXT_PUBLIC_COMPANY_KNOVATOR_URL),
} as const;

export default config;
