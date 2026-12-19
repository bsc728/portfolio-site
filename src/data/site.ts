// Site-wide settings. Edit text here instead of hunting through pages.
export const site = {
  name: 'Brian Colbert',
  url: 'https://brian-colbert.com',
  description:
    'Brian Colbert is a creative director with skills in Brand storytelling, CGI, VFX, interactive design, brand strategy and more.',
  googleAnalyticsId: 'G-47X5PTCFLF', // set to '' to turn analytics off
  // Contact form: create a free access key at https://web3forms.com and paste it here.
  web3formsKey: '81790835-bdbd-41b3-a084-b6bd1c2824f6',
  // Ways to reach Brian, shown in the footer and on the contact page. Leave '' to hide a link.
  linkedin: '', // e.g. 'https://www.linkedin.com/in/<name>/'
  email: '', // e.g. 'hello@brian-colbert.com'
  resume: '', // e.g. '/media/brian-colbert-resume.pdf' (put the PDF in public/media/)
};

// Main menu, used by the header and footer.
export const nav = [
  { href: '/projects/', label: 'work' },
  { href: '/about/', label: 'about' },
  { href: '/contact/', label: 'contact' },
];

// Projects featured on the home page, in order. `slug` matches a file in src/content/work/.
// Title, year, category and colour come from that file; `video` is the looping clip on the card.
export const featured = [
  { slug: 'timberlandprosetra', video: '/media/ZEQWVmwIQgFnAYHycJG6ZYpsM.mp4' },
  { slug: 'moendisposal', video: '/media/Q2yeaE6hZDAloaENCOEc9L9x8oU.mp4' },
  { slug: 'internationaltrucks', video: '/media/8IKwgNfbA7oWKp4NoqGXLKdAMo.mp4' },
  { slug: 'advocate-health-care', video: '/media/8QoanaoUOWAix6YN69sD5Ae1mcs.mp4' },
  { slug: 'iadt', video: '/media/1GDxssep4Jo5reZ5GJq9cTcNMs.mp4' },
  { slug: 'kodakultra520', video: '/media/a66IwWecOol7PcZ779z6oaN0gE.mp4' },
];
