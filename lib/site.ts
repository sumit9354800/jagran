/**
 * Everything you are likely to edit lives in this file:
 * phone, email, services, videos, photos and reviews.
 */

export const SITE = {
  name: 'Divine Melodies by Mayank',
  hindiLine: 'भजन, कीर्तन और भक्ति के सुर',
  // Carried over from the old website. Check these before going live.
  bookingContact: 'Mayank Gupta Ji',
  phoneDisplay: '73007 50138',
  phoneE164: '917300750138',
  email: 'meet2mayank1995@gmail.com',
  hours: '7 am to 10 pm, every day',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
} as const;

export const telHref = `tel:+${SITE.phoneE164}`;
export const mailHref = `mailto:${SITE.email}`;

export function whatsappHref(message: string): string {
  return `https://wa.me/${SITE.phoneE164}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_HELLO = whatsappHref(
  'Jai Shri Shyam! I would like to book Divine Melodies by Mayank for a programme.'
);

export interface Service {
  slug: string;
  name: string;
  hindi: string;
  summary: string;
  includes: string[];
  goodFor: string;
  image: string;
  alt: string;
  /** Which part of the photo to keep when it is cropped. */
  focus?: string;
  /** id of a video below */
  video?: string;
}

export const SERVICES: Service[] = [
  {
    slug: 'shyam-baba-bhajan-kirtan',
    name: 'Shyam Baba Bhajan & Kirtan',
    hindi: 'श्याम बाबा भजन और कीर्तन',
    summary:
      'An evening sung to Khatu Wale Shyam Baba. It opens with vandana, builds into bhajans the whole sangat can join, and closes with aarti.',
    includes: [
      'Ganesh and Guru vandana to open',
      'Shyam Baba bhajans, with your own favourites added',
      'Kirtan the whole family sings together',
      'Aarti to close',
    ],
    goodFor: 'Ekadashi, birthdays, anniversaries and mandir utsavs',
    image: '/images/video-phoolon-ka-darbar.jpg',
    alt: 'Mayank singing with one arm raised beside Shyam Baba’s flower-decorated darbar',
    focus: '50% 42%',
    video: 'shyam-darbar',
  },
  {
    slug: 'mata-rani-ki-chowki-jagran',
    name: 'Mata Rani Ki Chowki & Jagran',
    hindi: 'माता रानी की चौकी और जागरण',
    summary:
      'Devi bhents and Durga stuti for Mata Rani. Choose an evening chowki, or a jagran that carries on through the night to the morning aarti.',
    includes: [
      'Jyot prachand and opening stuti',
      'Mata Rani ki bhentein',
      'Tara Rani ki katha, for a jagran',
      'Aarti and bhog',
    ],
    goodFor: 'Navratri, mannat, mundan and new beginnings',
    image: '/images/service-mata-chowki.jpg',
    alt: 'A Mata Ki Chowki altar with marigold garlands, a kalash and lit diyas',
    video: 'golden-stage',
  },
  {
    slug: 'sai-sandhya',
    name: 'Sai Sandhya',
    hindi: 'साईं संध्या',
    summary:
      'A calm evening of Sai bhajans, sung at an unhurried pace so that everyone, elders included, can sit, listen and sing along.',
    includes: ['Sai vandana to open', 'Sai Baba bhajans and dhun', 'Sai aarti to close'],
    goodFor: 'Thursdays, home gatherings and family functions',
    image: '/images/video-baithak.jpg',
    alt: 'Mayank seated on the floor with a red chunri, singing into a microphone',
    focus: '50% 18%',
    video: 'baithak',
  },
  {
    slug: 'rani-sati-dadi-kirtan',
    name: 'Rani Sati Dadi Kirtan',
    hindi: 'राणी सती दादी कीर्तन',
    summary:
      'Kirtan and mangal songs for Dadi Ji of Jhunjhunu, sung the way families have always sung them, with chunri and mehndi songs if you wish.',
    includes: ['Dadi Ji’s vandana', 'Dadi bhajans and mangal geet', 'Chunri and mehndi bhajans on request', 'Dadi Ji’s aarti'],
    goodFor: 'Bhadrapad Amavasya, family poojas and mangal path gatherings',
    image: '/images/video-golden-stage.jpg',
    alt: 'Mayank wearing a marigold garland, singing on a golden stage',
    focus: '50% 36%',
    video: 'golden-stage',
  },
  {
    slug: 'bhajan-clubbing',
    name: 'Bhajan Clubbing',
    hindi: 'भजन क्लबिंग',
    summary:
      'Bhajans with the energy of a concert. Bigger beats, a standing crowd and everyone singing, with devotion still at the centre.',
    includes: ['High-energy bhajans and dhun', 'Back-to-back medleys', 'Songs picked for a younger crowd'],
    goodFor: 'Colleges, societies, sangeet nights and youth events',
    image: '/images/video-pandal-kirtan.jpg',
    alt: 'Mayank in garlands singing to a packed pandal under coloured drapes',
    focus: '50% 22%',
    video: 'yellow-pandal',
  },
  {
    slug: 'sufi-devotional-nights',
    name: 'Sufi & Devotional Musical Nights',
    hindi: 'सूफ़ी और भक्ति संगीत की रात',
    summary:
      'An evening that moves between Sufi kalaam and bhajans, for guests who love music as much as they love prayer.',
    includes: ['Sufi kalaam and devotional songs', 'A set planned around your guests', 'Song requests on the night'],
    goodFor: 'Weddings, receptions, anniversaries and cultural evenings',
    image: '/images/stage-lights.jpg',
    alt: 'Mayank singing under purple stage lights, with a tilak and a cream stole',
    video: 'baithak',
  },
  {
    slug: 'live-bhajan-concerts',
    name: 'Live Bhajan Concerts',
    hindi: 'लाइव भजन कॉन्सर्ट',
    summary:
      'A full stage programme for a large gathering, sung live, with the song list shaped around your occasion.',
    includes: ['A full-length live stage set', 'Bhajans chosen for the occasion', 'Sound requirements discussed in advance'],
    goodFor: 'Mandir committees, melas, societies and festivals',
    image: '/images/video-yellow-pandal.jpg',
    alt: 'Mayank on stage with one arm raised high, in front of a yellow flower backdrop',
    focus: '50% 26%',
    video: 'pandal-kirtan',
  },
  {
    slug: 'spiritual-event-management',
    name: 'Complete Spiritual Event Management',
    hindi: 'संपूर्ण आध्यात्मिक आयोजन',
    summary:
      'One call for the whole programme. Tell us the occasion and the venue, and we plan the darbar, sound and singing together.',
    includes: ['Darbar and flower decoration', 'Stage, sound and lights', 'Singer and musicians', 'Running order for the day'],
    goodFor: 'Families and committees who want one person to speak to',
    image: '/images/video-shyam-darbar.jpg',
    alt: 'Mayank singing in a decorated mandir hall, with devotees seated before the darbar',
    focus: '50% 34%',
    video: 'phoolon-ka-darbar',
  },
];

/** From the old website. Still bookable, listed more quietly. */
export const MORE_SERVICES = ['Sampurna Sundarkand Path', 'Griha Pravesh Kirtan'];

export interface Media {
  id: string;
  title: string;
  image: string;
  alt: string;
  video?: string;
  length?: string;
  wide?: boolean;
}

const clip = (id: string, title: string, alt: string, length: string): Media => ({
  id,
  title,
  alt,
  length,
  image: `/images/video-${id}.jpg`,
  video: `/videos/${id}.mp4`,
});

export const VIDEOS: Media[] = [
  clip('phoolon-ka-darbar', 'Beside Shyam Baba’s flower darbar', 'Mayank singing with one arm raised beside a darbar covered in red and orange flowers', '1:10'),
  clip('pandal-kirtan', 'A pandal full of devotees', 'Mayank in garlands singing to a seated crowd', '0:24'),
  clip('yellow-pandal', 'Arms raised, full voice', 'Mayank singing in front of a yellow flower backdrop', '1:19'),
  clip('golden-stage', 'On the golden stage', 'Mayank in a marigold garland singing at a music stand', '1:02'),
  clip('shyam-darbar', 'Kirtan in the mandir hall', 'Mayank singing in a mandir hall with devotees seated on the floor', '0:45'),
  clip('shyam-darshan', 'Shyam Baba’s darshan', 'Shyam Baba’s shringar above Mayank, who is singing', '0:54'),
  clip('baithak', 'A seated baithak', 'Mayank seated on the floor, singing into a microphone', '1:52'),
  clip('mandir-sangat', 'Among the sangat', 'Mayank singing while devotees watch and record on their phones', '2:00'),
];

export const PHOTOS: Media[] = [
  { id: 'p-front', title: 'Singing at the mandir', image: '/images/mandir-front.jpg', alt: 'Mayank with a tilak, singing in front of a wall of flowers', wide: true },
  { id: 'p-portrait', title: 'On stage', image: '/images/stage-portrait.jpg', alt: 'Mayank smiling as he sings, one hand held out to the audience' },
  { id: 'p-lights', title: 'Under the stage lights', image: '/images/stage-lights.jpg', alt: 'Mayank singing under purple stage lights', wide: true },
  { id: 'p-side', title: 'Calling the sangat to join in', image: '/images/mandir-side.jpg', alt: 'Mayank turned to the side, gesturing as he sings', wide: true },
  { id: 'p-duet', title: 'With a devotee on stage', image: '/images/stage-duet.jpg', alt: 'Mayank singing with one arm around a devotee', wide: true },
];

export interface Review {
  quote: string;
  name: string;
  occasion: string;
}

/**
 * Add real reviews here and a reviews section appears on the home page.
 * Example: { quote: '...', name: 'Name', occasion: 'Mata Ki Chowki, Kanpur' }
 */
export const REVIEWS: Review[] = [];

export const getService = (slug: string) => SERVICES.find((s) => s.slug === slug);
export const getVideo = (id?: string) => VIDEOS.find((v) => v.id === id);
