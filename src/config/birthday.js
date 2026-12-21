/**
 * Centralized Birthday Configuration
 * ----------------------------------
 * Customize names, messages, story beats, photo, audio track, and memory cards here.
 * For local assets, place files inside `/public/images/` and `/public/audio/`.
 */

export const birthdayConfig = {
  recipient: {
    name: 'Mary',
    nickname: 'bestie',
    age: 19,
    milestoneLabel: 'Chapter 19',
    dateLabel: 'Chapter 19 • A New Era',
  },

  sender: {
    name: 'Your Favorite Person',
  },

  music: {
    // Drop an MP3 into `public/audio/birthday-song.mp3` or use a hosted audio URL.
    src: '/audio/hbd.mp3',
    title: 'Birthday Waltz (Soft Piano)',
    artist: '19th Milestone Mix',
    volume: 0.45,
  },

  modal: {
    eyebrow: 'A Little 19th Surprise',
    question: 'Want to play some music for the full experience?',
    subtitle: 'Best enjoyed with sound on soft pink sparkles ahead.',
    acceptLabel: 'Yes, play music',
    declineLabel: 'Continue quietly',
  },

  intro: {
    greetingPrefix: 'Hi,',
    subtitle: 'Today is a very special day, you are officially 19 Love!.',
    badge: '19th Birthday Edition',
  },

  chatbox: {
    contactName: 'Mary',
    contactStatus: 'Today • Milestone Edition',
    message:
      'Happy 19th Birthday Love!! Gusto ko lang sabihin na sobrang mahal na mahal kita. Sana maging masaya ka sa araw na ito at sa lahat ng darating na taon. I love you so much and I hope you have the best birthday ever! 💖🎉',
    sendLabel: 'Send',
    sentStatus: 'Delivered with love ♥',
  },

  // Emotional story sequence: each item supports plain text or highlighted rose-gold spans.
  story: [
    {
      id: 'line-1',
      segments: [
        { text: 'I was going to send a simple ', highlight: false },
        { text: 'text message...', highlight: true },
      ],
      duration: 2.3,
    },
    {
      id: 'line-2',
      segments: [
        { text: 'Then I paused and realized ', highlight: false },
        { text: 'something.', highlight: true },
      ],
      duration: 2.1,
    },
    {
      id: 'line-3',
      segments: [
        { text: 'Turning ', highlight: false },
        { text: '19', highlight: true },
        { text: ' only happens once in a lifetime.', highlight: false },
      ],
      duration: 2.5,
    },
    {
      id: 'line-4',
      segments: [
        { text: 'Turning 19 deserves something a little more ', highlight: false },
        { text: 'magical.', highlight: true },
      ],
      duration: 2.6,
    },
  ],

  photos: {
    hero: '/images/photo-6.jpg', // Main Polaroid photo in SceneHero.vue
    memories: [
      { src: '/images/photo-1.jpg', caption: 'My favorite smile' },
      { src: '/images/photo-2.jpg', caption: 'Best day together' },
      { src: '/images/photo-3.jpg', caption: 'More memories to come' },
    ],
  },

  hero: {
    headline: 'Happy 19th Birthday!',
    subheadline: 'I am happy to meet you and I am grateful for your presence in my life.',
    photoUrl: '/images/photo-1.jpg',
    photoAlt: '19th Birthday Polaroid Keepsake',
    polaroidCaption: 'Forever glowing at 19 ',
    polaroidDate: 'EST. CHAPTER 19',
    continueLabel: 'Make your 19th wish',
  },

  extras: {
    wishTitle: 'Make a 19th Birthday Wish',
    wishInstruction: 'Close your eyes, think of one dream for year 19, and tap to blow out the candle.',
    wishButtonLabel: 'Blow the Candle',
    wishRevealedTitle: 'Wish Sealed in Rose-Gold ',
    wishRevealedMessage:
      'May every wish you whispered today bloom effortlessly over the next 365 days. The best is only beginning! I love you so much bab!!!',
    continueLabel: 'Open our photo scrapbook',
  },

  collage: {
    title: '19 Moments of You',
    subtitle: 'A little scrapbook of my favorite memories together.',
    continueLabel: 'Read final note',
    photos: [
      { id: 1, src: '/images/smile_ever.jpg', caption: 'My favorite smile', rotate: '-3deg', span: 'col-span-2 sm:col-span-1 row-span-1', tapeColor: '#FBCFE8' },
      { id: 2, src: '/images/afternoon.jpg', caption: 'Soft afternoons', rotate: '2deg', span: 'col-span-1 row-span-1', tapeColor: '#FDE68A' },
      { id: 3, src: '/images/unforgettable_day.jpg', caption: 'That unforgettable day', rotate: '-2deg', span: 'col-span-1 row-span-1', tapeColor: '#E9D5FF' },
      { id: 4, src: '/images/smile.jpg', caption: 'Best smile ever', rotate: '3deg', span: 'col-span-2 sm:col-span-1 row-span-1', tapeColor: '#FBCFE8' },
      { id: 5, src: '/images/glowing.jpg', caption: 'Always glowing', rotate: '-1.5deg', span: 'col-span-1 row-span-1', tapeColor: '#F9A8D4' },
      { id: 6, src: '/images/photo-6.jpg', caption: 'Here’s to 19!', rotate: '2.5deg', span: 'col-span-1 row-span-1', tapeColor: '#FDE68A' },
    ],
  },

  outro: {
    eyebrow: 'Celebrate your 19th!',
    title: 'Happy 19th, Always.',
    message:
      'Thankyou for being the most girlfriend and for being the most amazing person in my life. I am so grateful for you and I hope this birthday is as special as you are. I love you so much and I can’t wait to celebrate many more birthdays with you.',
    signature: 'With all the love bab ^_^,',
    replayLabel: 'Watch it again',
  },
}
