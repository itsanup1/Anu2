export type PhotoAspect = 'portrait' | 'landscape' | 'tall' | 'wide';

export type PhotoSize = 'large' | 'medium' | 'small';

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  chapter: '01 — The little moments' | '02 — That smile' | '03 — My favourite girl';
  title: string;
  note: string;
  aspect: PhotoAspect;
  size: PhotoSize;
  offsetClass?: string;
}

export interface NicknameEntry {
  id: string;
  name: string;
  annotation: string;
  style: 'stamp' | 'ticket' | 'note' | 'card' | 'sticker';
  rotation: number;
  accent: 'ivory' | 'blush' | 'sage' | 'paper';
  isSpecial?: boolean;
}

export interface InsideJokeEntry {
  id: string;
  title: string;
  note: string;
  tag: string;
}

export interface CommitmentItem {
  number: string;
  statement: string;
  reflection: string;
}

export const anuWorldConfig = {
  meta: {
    title: 'A Little World for Anu',
    recipient: 'Anu',
    sender: 'Anup',
  },

  animation: {
    enableSmoothScroll: true,
    revealOnce: true,
    petalFallCount: 16,
  },

  envelope: {
    kicker: 'Private correspondence',
    headline: 'For my favourite girl.',
    subtitle: 'Anu, I made a little something for you.',
    handwrittenNote: 'Take your time, sleepy little potato.',
    actionLabel: 'Break the seal to open',
    skipLabel: 'Read directly',
  },

  letter: {
    sectionNumber: '01',
    sectionLabel: 'The Letter',
    dateLabel: 'Written quietly, with a clear head',
    salutation: 'Anu,',
    marginNotes: [
      {
        id: 'note-1',
        text: 'No excuses here — only honesty.',
        position: 'top',
      },
      {
        id: 'note-2',
        text: 'Your voice matters just as much as mine.',
        position: 'middle',
      },
    ],
    paragraphs: [
      'Anu, I wish I had handled last night differently.',
      'I was confused, I had so many emotions going on in my head, and instead of slowing down and understanding things properly, I let those emotions take over.',
      "But what I regret most is the way I made those rules. I shouldn't have made it sound like you always have to ask me or follow something I've decided on my own.",
      "We're two people in this relationship. I should've asked you what you wanted, how you felt and what would make both of us comfortable.",
      'Mala tujh aikun ghayla hava hota, Anu.',
      "We could've discussed everything calmly, without turning it into something so heavy.",
      "I don't want you to feel like you need permission to be yourself. I want us to understand each other, make decisions together and find things that work for both of us.",
      "And the most important thing, kahihi jhala jari i was overwhelmed instead of sleeping to clam my self, me thoda jagun tula jawal ghyayla hava hota, I'm sorry baccha.",
      "I'm not promising that I'll never get confused or emotional again. But I want to become better at communicating, listening and understanding before reacting. And care and love you properly. Cause I'll learn to love you perfectly throughout this journey of ours.",
      "I'm really sorry, my babyy.",
      'I love you. And I want to show you that I can do better, not just say it.',
    ],
    signOffIntro: 'Always yours loving and thodasa dumb,',
    signature: 'Anup ♡',
  },

  bouquet: {
    sectionNumber: '02',
    sectionLabel: 'A Bouquet For My Princess',
    title: 'Pink roses, gathered slowly.',
    subtitle: 'Tap the rosebuds when you are ready to let them open.',
    budPrompt: 'Open the bouquet',
    bloomedMessage: 'These are for you, My Flower.',
    annotations: [
      'Soft pink — our love',
      'No rush, let each petal open',
      'For my Patlinbai',
    ],
  },

  gallery: {
    sectionNumber: '03',
    sectionLabel: 'Your Personal Art Gallery',
    title: 'Some of my favourite views.',
    intro:
      'An ever-growing little collection of the girl who makes ordinary moments special.',
    chapters: [
      '01 — The little moments',
      '02 — That smile',
      '03 — My favourite girl',
    ] as const,
    emptyStateTitle: 'Frames waiting for your prints',
    emptyStateDescription:
      'Add photographs as photo-01.jpg through photo-08.jpg inside public/images/anu/ (or edit src/config/anuWorldConfig.ts) to fill this exhibition.',
    photos: [
      {
        id: 'photo-01',
        src: '/images/anu/photo-01.jpg',
        alt: 'Anu — Frame 01 in The little moments',
        chapter: '01 — The little moments',
        title: 'Plate I',
        note: 'Truly The LOML is gorgeous',
        aspect: 'portrait',
        size: 'large',
      },
      {
        id: 'photo-02',
        src: '/images/anu/photo-02.jpg',
        alt: 'Anu — Frame 02 in The little moments',
        chapter: '01 — The little moments',
        title: 'Plate II',
        note: 'Disarming, sadi ghalun chhan disteee, Sudar ani phakt majhi ',
        aspect: 'landscape',
        size: 'medium',
      },
      {
        id: 'photo-03',
        src: '/images/anu/photo-03.jpg',
        alt: 'Anu — Frame 03 in That smile',
        chapter: '02 — That smile',
        title: 'Plate III',
        note: 'That smile always makes me have crush on her again',
        aspect: 'wide',
        size: 'medium',
      },
      {
        id: 'photo-04',
        src: '/images/anu/photo-04.jpg',
        alt: 'Anu — Frame 04 in That smile',
        chapter: '02 — That smile',
        title: 'Plate IV',
        note: 'Not gonna lie, my babyy is the most beautiful girl in the world',
        aspect: 'wide',
        size: 'small',
      },
      {
        id: 'photo-05',
        src: '/images/anu/photo-05.jpg',
        alt: 'Anu — Frame 05 in That smile',
        chapter: '02 — That smile',
        title: 'Plate V',
        note: 'Hehe, chhupkese nikala tha , sorryyy',
        aspect: 'portrait',
        size: 'large',
      },
      {
        id: 'photo-06',
        src: '/images/anu/photo-06.jpg',
        alt: 'Anu — Frame 06 in My favourite girl',
        chapter: '03 — My favourite girl',
        title: 'Plate VI',
        note: 'Ahmmmm, no words this beauty cant be described just by word',
        aspect: 'portrait',
        size: 'medium',
      },
      {
        id: 'photo-07',
        src: '/images/anu/photo-07.jpg',
        alt: 'Anu — Frame 07 in My favourite girl',
        chapter: '03 — My favourite girl',
        title: 'Plate VII',
        note: 'Ohh myy myyy, ahmmm shes my wifee hehe',
        aspect: 'landscape',
        size: 'small',
      },
      {
        id: 'photo-08',
        src: '/images/anu/photo-08.jpg',
        alt: 'Anu — Frame 08 in My favourite girl',
        chapter: '03 — My favourite girl',
        title: 'Plate VIII',
        note: 'Huhh , mani mauu kuthliiii... Najar nko lago majhya babdya laa',
        aspect: 'tall',
        size: 'large',
      },
    ] satisfies GalleryPhoto[],
  },

  scrapbook: {
    sectionNumber: '04',
    sectionLabel: 'Scrapbook & Little Names',
    title: 'The girl behind all these nicknames.',
    subtitle:
      'Every name carries a different little piece of how fond I am of you.',
    bunnyNote: 'A tiny note delivery for Madam Jii.',
    nicknames: [
      {
        id: 'anu',
        name: 'Anu',
        annotation: 'My favourite word to say softly.',
        style: 'card',
        rotation: -1.5,
        accent: 'paper',
      },
      {
        id: 'baby',
        name: 'Baby',
        annotation: 'When I just want to hold you close.',
        style: 'note',
        rotation: 2,
        accent: 'blush',
      },
      {
        id: 'bubu',
        name: 'Bubu',
        annotation: 'Soft, goofy, completely ours.',
        style: 'stamp',
        rotation: -2.2,
        accent: 'ivory',
      },
      {
        id: 'baccha',
        name: 'Baccha',
        annotation: 'When you look extra tiny and cute.',
        style: 'ticket',
        rotation: 1.4,
        accent: 'paper',
      },
      {
        id: 'piluu',
        name: 'Piluu',
        annotation: 'Sweetest little sound.',
        style: 'note',
        rotation: -1,
        accent: 'sage',
      },
      {
        id: 'sonulya',
        name: 'Sonulya',
        annotation: 'Pure warmth in one Marathi name.',
        style: 'card',
        rotation: 2.1,
        accent: 'ivory',
      },
      {
        id: 'duggu',
        name: 'Duggu',
        annotation: 'Always makes me smile.',
        style: 'stamp',
        rotation: -1.8,
        accent: 'blush',
      },
      {
        id: 'mommy',
        name: 'Mommy ❤️',
        annotation: 'I love calling her , she is my mommy im her babyy',
        style: 'card',
        rotation: 1.2,
        accent: 'paper',
        isSpecial: true,
      },
      {
        id: 'cupcake',
        name: 'Cupcake 🐣',
        annotation: 'Sweetest little soul.',
        style: 'sticker',
        rotation: -1.4,
        accent: 'blush',
      },
    ] satisfies NicknameEntry[],
    insideJokes: [
      {
        id: 'potato',
        title: 'Sleepy little potato.',
        note: 'Cozy, half-asleep, and impossible not to adore. majha piluu umwahhhh',
        tag: 'Note 01',
      },
      {
        id: 'madam',
        title: 'Madam Jii.',
        note: 'With full mock-serious respect, always.',
        tag: 'Note 02',
      },
      {
        id: 'patlinbai-joke',
        title: 'Patlinbai',
        note: 'Her favourite one, and the quickest way to make her shy. Yupp tuch ggg majhii patlinbaiiii',
        tag: 'Note 03',
      },
      {
        id: 'cupcake-joke',
        title: 'Cute little cupcake.',
        note: 'Soft-hearted and endlessly endearing. khaun takellll mee tulaaaaa',
        tag: 'Note 04',
      },
    ] satisfies InsideJokeEntry[],
  },

  promises: {
    sectionNumber: '05',
    sectionLabel: 'My Commitments',
    title: 'Not rules. A little more understanding.',
    subtitle:
      'These are not expectations placed on you. They are quiet promises I am holding myself to.',
    items: [
      {
        number: 'I',
        statement: 'Ask instead of assuming.',
        reflection:
          'Check in with what you actually feel and want before building a story in my head.',
      },
      {
        number: 'II',
        statement: 'Listen instead of immediately reacting.',
        reflection:
          'Slow down when emotions rise, so you feel heard rather than overwhelmed.',
      },
      {
        number: 'III',
        statement: 'Discuss things together instead of deciding unilaterally.',
        reflection:
          'Two voices in every decision that touches both of us — never one-sided rules.',
      },
      {
        number: 'IV',
        statement: 'Give each other room to express thoughts and feelings.',
        reflection:
          'Keep space open for honesty without heaviness, pressure, or fear of an argument.',
      },
      {
        number: 'V',
        statement: "After the argument, I'll take my babyy close",
        reflection:
          'Arguments hote rahenge baba, prr merii gudiya rani ek hii haii aurr usse aise na sone denge humm.❤️',
      },
    ] satisfies CommitmentItem[],
  },

  finalNote: {
    sectionNumber: '06',
    sectionLabel: 'The Final Note',
    lines: [
      'To my favourite cupcake,',
      "I can't change how last night went, but I can take responsibility for it and do better from here.",
      'You deserve to be heard, understood and respected.',
      'My love is all yours to take',
      'I love you, Anu.',
    ],
    closing: 'A big hug from your Baby. ♡',
    footnote: 'Made quietly for my princess, with all my heart.',
  },
};
