import { ArrowRight, ArrowUpRight, Link2 } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import Button from '@/components/ui/Button';
import { Card, CardTitle } from '@/components/ui/Card';
import SEO from '@/components/SEO';
import { bioLinks } from '@/data/bioLinks';
import { colors } from '@/styles/tokens';

const siteOrigin = 'https://www.origines.media';

function getDestination(href: string) {
  try {
    if (/^https?:\/\//i.test(href)) {
      const url = new URL(href);
      if (!url.username && !url.password) return { as: 'a' as const, href: url.href };
    }

    if (href.startsWith('/') && !href.startsWith('//')) {
      const url = new URL(href, siteOrigin);
      if (url.origin === siteOrigin && !url.pathname.startsWith('//')) {
        return { as: 'link' as const, to: `${url.pathname}${url.search}${url.hash}` };
      }
    }
  } catch {
    return null;
  }

  return null;
}

const [featured, ...otherLinks] = bioLinks.flatMap((link) => {
  const destination = getDestination(link.href);
  return destination ? [{ ...link, destination }] : [];
});

const focusClasses = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white';
const cardActionClasses = `min-h-11 after:absolute after:inset-0 ${focusClasses}`;

export default function BioPage() {
  const reduceMotion = useReducedMotion();

  return (
    <main className="min-h-[100dvh] bg-origines-dark text-origines-light font-inter">
      <SEO
        title="Origines Media sur Instagram"
        description="Les liens d’Origines Media sur Instagram. Retrouvez nos articles, vidéos et la Lettre du dimanche."
        url="/bio"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="mx-auto max-w-xl pb-12 pt-8 sm:pt-12"
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <header className="mb-6 flex flex-col items-center text-center sm:mb-8">
            <img src="/logos/logo-white.webp" alt="" width={64} height={64} className="size-14 sm:size-16" />
            <h1 className="mt-4 font-montserrat text-4xl font-bold tracking-archivo sm:text-5xl">
              Origines Media
            </h1>
            <p className="mt-2 text-base text-white/75">Articles, documentaires et témoignages.</p>
          </header>

          {featured && (
            <section aria-labelledby="bio-featured-title" className="mb-4 sm:mb-6">
              <Card className="bg-[var(--stone900)] focus-within:border-violet-400">
                <div className={featured.image ? 'grid sm:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]' : ''}>
                  {featured.image && (
                    <div className="relative h-32 overflow-hidden bg-black sm:col-start-2 sm:row-start-1 sm:h-auto">
                      <img
                        src={featured.image}
                        alt=""
                        className="absolute inset-0 h-full w-full object-cover object-[center_62%] sm:object-center"
                      />
                    </div>
                  )}
                  <div className="p-5 sm:col-start-1 sm:row-start-1 sm:p-6">
                    <p className="mb-2 text-xs font-semibold uppercase tracking-eyebrow text-violet-300">À la une</p>
                    <h2 id="bio-featured-title" className="font-montserrat text-2xl font-bold leading-tight">
                      {featured.title}
                    </h2>
                    <p className="mb-4 mt-2 text-sm leading-relaxed text-white/75">{featured.description}</p>
                    <Button
                      {...featured.destination}
                      variant="cta"
                      color={colors.primary.violet}
                      rightIcon={featured.destination.as === 'a' ? ArrowUpRight : ArrowRight}
                      className={`!text-origines-dark ${cardActionClasses}`}
                    >
                      {featured.label}
                    </Button>
                  </div>
                </div>
              </Card>
            </section>
          )}

          {otherLinks.length > 0 && (
            <nav aria-label="Autres liens Origines">
              <ul className="grid gap-3">
                {otherLinks.map(({ id, title, description, label, destination, icon: Icon = Link2, image }) => (
                  <li key={id}>
                    <Card className="bg-[var(--stone900)] focus-within:border-violet-400">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 p-3 sm:flex-nowrap sm:p-4">
                        {image ? (
                          <img src={image} alt="" width={40} height={40} loading="lazy" className="size-10 shrink-0 rounded-lg object-cover" />
                        ) : (
                          <div className="grid size-10 shrink-0 place-items-center rounded-lg bg-violet-500/10 text-violet-300">
                            <Icon size={19} aria-hidden="true" />
                          </div>
                        )}
                        <div className="min-w-0 flex-1 basis-2/3 sm:basis-auto">
                          <CardTitle as="h2" className="!mb-1 text-base">{title}</CardTitle>
                          <p className="text-sm leading-snug text-white/75">{description}</p>
                        </div>
                        <Button
                          {...destination}
                          variant="ghost"
                          rightIcon={destination.as === 'a' ? ArrowUpRight : ArrowRight}
                          className={`ml-auto text-right ${cardActionClasses}`}
                        >
                          {label}
                        </Button>
                      </div>
                    </Card>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          <p className="mt-6 text-center text-sm text-white/75">D’autres liens bientôt disponibles.</p>
          <footer className="mt-6 text-center">
            <Button as="link" to="/" variant="ghost" size="sm" className={`min-h-11 ${focusClasses}`}>
              Accueil d’Origines Media
            </Button>
          </footer>
        </motion.div>
      </div>
    </main>
  );
}
