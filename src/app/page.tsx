import About from '@/components/About';
import Contact from '@/components/Contact';
import Experience from '@/components/Experience';
import FAQ from '@/components/FAQ';
import Footer from '@/components/Footer';
import Hero from '@/components/Hero';
import Navbar from '@/components/Navbar';
import Projects from '@/components/Projects';
import Skills from '@/components/Skills';
import { faqData, portfolioData } from '@/lib/data';
import { absoluteUrl, siteConfig } from '@/lib/site';

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: portfolioData.name,
  jobTitle: portfolioData.role,
  description: portfolioData.bio,
  email: `mailto:${portfolioData.email}`,
  telephone: portfolioData.phone,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Surat',
    addressRegion: 'Gujarat',
    addressCountry: 'IN',
  },
  url: siteConfig.url,
  image: absoluteUrl('/opengraph-image'),
  sameAs: [portfolioData.github, portfolioData.linkedin].filter(Boolean),
  knowsAbout: ['Next.js', 'React', 'Node.js', 'TypeScript', 'MERN Stack'],
};

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: siteConfig.name,
  url: siteConfig.url,
  description: siteConfig.description,
  inLanguage: 'en-IN',
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqData.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.a,
    },
  })),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([personSchema, websiteSchema, faqSchema]),
        }}
      />
      <main className="min-h-screen bg-midnight-black text-white">
        <Navbar />
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Experience />
        <FAQ />
        <Contact />
        <Footer />
      </main>
    </>
  );
}
