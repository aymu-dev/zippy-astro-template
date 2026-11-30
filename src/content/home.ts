// Home (landing page): all copy of the page, one object per section, in page order.
// Brand, menus and footer links live in src/data/site.ts; photos in src/data/photos.ts.
import type { ComponentProps } from 'astro/types';
import { alt as photoAlt, face, url as photoUrl } from '../data/photos';
import type HeroPhone from '../sections/hero-phone/HeroPhone.astro';
import type FeatureTrio from '../sections/feature-trio/FeatureTrio.astro';
import type MockupSplit from '../sections/mockup-split/MockupSplit.astro';
import type MediaSplit from '../sections/media-split/MediaSplit.astro';
import type StatsBand from '../sections/stats-band/StatsBand.astro';
import type StepsAccordion from '../sections/steps-accordion/StepsAccordion.astro';
import type PricingDuo from '../sections/pricing-duo/PricingDuo.astro';
import type TestimonialTrio from '../sections/testimonial-trio/TestimonialTrio.astro';
import type AppCta from '../sections/app-cta/AppCta.astro';
import type ContactForm from '../sections/contact-form/ContactForm.astro';

export const seo = {};


export const hero = {
  eyebrow: '#1 everyday payments platform',
  title: ['Money tools', 'for daily life'],
  text: 'Track spending, pay bills and grow your savings from one calm app. Every account, card and goal sits together, so your money finally makes sense.',
  cta: { label: 'Try It Free for 14 Days', href: '/pricing' },
  floatCard: { title: 'Debit', text: 'Safe and simple payments made with a single tap' },
  avatar: face('tee', 42),
} satisfies ComponentProps<typeof HeroPhone>; // @fill hero-phone

export const features = {
  id: 'features',
  layout: 'dot',
  srTitle: 'What Zippy does for you',
  items: [
    {
      icon: 'sliders',
      title: 'Control Spending',
      text: 'Set budgets for every category and see at a glance where your money goes each week, so overspending never catches you out.',
    },
    {
      icon: 'pie',
      title: 'Check & Pay Bills',
      text: 'Keep every bill in one list with its due date, then pay it in a tap from any account before late fees start to pile up.',
    },
    {
      icon: 'sliders',
      title: 'Follow Investments',
      text: 'Watch your stocks, funds and savings grow in one simple view, with clear charts that show how each holding moved today.',
    },
  ],
} satisfies ComponentProps<typeof FeatureTrio>; // @fill feature-trio

export const account = {
  mockup: 'bank',
  tone: 'white',
  brand: 'Zippy',
  title: ['Money with a', 'simpler toolkit'],
  items: [
    {
      title: 'Track spending and grow savings',
      text: 'Keep an eye on every purchase and see what remains once your bills are covered.',
    },
    {
      title: 'See and settle all your bills fast',
      text: 'Know where your income arrives from and how much leaves each of your accounts.',
    },
  ],
} satisfies ComponentProps<typeof MockupSplit>; // @fill mockup-split

export const bills = {
  title: ['View and handle', 'all bills with ease'],
  text: 'See every due date in one calm view, pay on time without any stress, and keep a clear record of what you spent each month and where it went.',
  photo: { src: photoUrl('lounge', 529, 618), alt: photoAlt('lounge') },
  play: true,
  checks: ['Connect your bank or card account', 'See your full balance at a glance', 'Live history of every transaction'],
} satisfies ComponentProps<typeof MediaSplit>; // @fill media-split

export const stats = {
  srTitle: 'Zippy in numbers',
  stats: [
    { value: '36K+', label: 'Happy clients worldwide' },
    { value: '94%', label: 'Total download growth' },
    { value: '64K+', label: 'Projects completed in full' },
  ],
} satisfies ComponentProps<typeof StatsBand>; // @fill stats-band

export const steps = {
  title: ['Begin the app', 'in a few steps'],
  text: 'Sign up, link your accounts and set your first budget. It only takes minutes, and the app guides you through every step.',
  steps: [
    {
      title: 'Download the app on your phone today',
      text: "Find Zippy in your phone's app store, install it in seconds and sign up with just your email address and a strong password.",
    },
    {
      title: 'Link your bank and every card account',
      text: 'Connect your bank and cards through a secure, read-only link, so every payment shows up in one place within a few minutes.',
    },
    {
      title: 'Set a monthly budget and track it live',
      text: 'Choose how much to spend on each category, and the app warns you before you go over, so the month ends with money to spare.',
    },
  ],
} satisfies ComponentProps<typeof StepsAccordion>; // @fill steps-accordion

export const pricing = {
  title: ['Simple, fair', 'pricing plans'],
  text: 'Pick the plan that suits how you manage money today and switch it any time. Every plan comes with the core tools to keep spending in check.',
  plans: [
    {
      name: 'Growth',
      price: '$199',
      description: 'Great for growing teams and young startups that want one clear home for their money.',
      cta: { label: 'Try It Free for 14 Days', href: '/pricing' },
      featuresTitle: 'Included in plan:',
      features: ['130+ Ready Blocks', 'Great for Founders, Freelancers', 'Styled with utility CSS', 'Priority Support', 'Ongoing Updates'],
    },
    {
      name: 'Corporate',
      price: '$399',
      description: 'Made for larger companies and owners who need full control of every team account.',
      cta: { label: 'Try It Free for 14 Days', href: '/pricing' },
      featuresTitle: 'Included in plan:',
      features: ['130+ Ready Blocks', 'Great for Founders, Freelancers', 'Styled with utility CSS', 'Priority Support', 'Ongoing Updates'],
    },
  ],
} satisfies ComponentProps<typeof PricingDuo>; // @fill pricing-duo

export const testimonials = {
  id: 'reviews',
  title: ['Trusted for everyday money'],
  items: [
    {
      quote:
        'I really enjoy apps that make my days lighter! Everything I need sits in one place, and that keeps our whole team better organized and focused on users.',
      name: 'Daniel Brooks',
      role: 'Project Manager at Corelane',
      avatar: { src: face('glasses', 90), alt: photoAlt('glasses') },
    },
    {
      quote:
        'What I like most is having it all in one spot: I can send emails and texts, run a live chat, and show pop-ups and push alerts across my website and on each page.',
      name: 'Marcus Hale',
      role: 'Founder at Mindloop',
      avatar: { src: face('beardBlue', 90), alt: photoAlt('beardBlue') },
    },
    {
      quote:
        'Simple to learn and quick to set up. I can give live help to the people on my site the moment they ask. It also connects with lots of tools.',
      name: 'Owen Carter',
      role: 'UX Lead at Brightfold',
      avatar: { src: face('curly', 90), alt: photoAlt('curly') },
    },
  ],
} satisfies ComponentProps<typeof TestimonialTrio>; // @fill testimonial-trio

export const app = {
  title: ['A brighter future', 'for your finances'],
  text: 'Manage spending, savings and bills from one simple app built for real life. Get set up in minutes and see your whole money picture right away.',
  stores: [
    { kicker: 'Download on the', label: 'App Shelf', href: '#', icon: 'download' },
    { kicker: 'Get it on', label: 'Store Hub', href: '#', icon: 'bag' },
  ],
  rating: { title: 'Loved by 50k+ customers', score: '4.4/5', reviews: '3,841 Reviews', stars: 5 },
  photo: { src: photoUrl('phoneWall', 706, 752), alt: photoAlt('phoneWall') },
} satisfies ComponentProps<typeof AppCta>; // @fill app-cta

export const contact = {
  id: 'contact',
  title: ['Contact Us'],
  text: 'Zippy hands you the blocks and parts you need to launch a polished site, product page or admin dashboard for any SaaS.',
  form: {
    name: 'Name',
    email: 'Email',
    message: 'Message',
    submit: 'Send',
    nameError: 'Please enter your name.',
    emailError: 'Please enter a valid email address.',
    messageError: 'Please write a message of at least 10 characters.',
    success: 'Thanks! Your message is on its way. We will reply within one working day.',
  },
} satisfies ComponentProps<typeof ContactForm>; // @fill contact-form
