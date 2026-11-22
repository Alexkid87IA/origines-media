import { BookOpen, Play, ShoppingBag, type LucideIcon } from 'lucide-react';

interface BioLink {
  id: string;
  title: string;
  description: string;
  label: string;
  href: string;
  image?: string;
  icon?: LucideIcon;
}

// La première carte est mise en avant. Pour une cagnotte ou un partenaire,
// renseigner l'URL HTTPS complète dans href et le texte du bouton dans label.
export const bioLinks: BioLink[] = [
  {
    id: 'soutenir-ramatou',
    title: 'Soutenir Ramatou',
    description: 'Sa famille a lancé une cagnotte de soutien sur Leetchi.',
    label: 'Voir la cagnotte sur Leetchi',
    href: 'https://www.leetchi.com/fr/c/soutien-a-ramatou-victime-de-lattaque-du-23-octobre-2026-2713992983',
  },
  {
    id: 'lettre',
    title: 'La Lettre du dimanche',
    description: 'Chaque dimanche, une réflexion et des recommandations dans votre boîte mail.',
    label: 'Découvrir la lettre',
    href: '/lettre-du-dimanche',
    image: '/images/mini-newsletter.jpg',
  },
  {
    id: 'articles',
    title: 'Les articles',
    description: 'Récits, témoignages et réflexions.',
    label: 'Lire les articles',
    href: '/articles',
    icon: BookOpen,
  },
  {
    id: 'youtube',
    title: 'Origines sur YouTube',
    description: 'Nos documentaires, interviews et reportages.',
    label: 'Voir la chaîne',
    href: 'https://www.youtube.com/@originesmedia',
    icon: Play,
  },
  {
    id: 'boutique',
    title: 'La boutique',
    description: 'Guides, carnets et ressources à explorer.',
    label: 'Voir la boutique',
    href: '/boutique',
    icon: ShoppingBag,
  },
];
