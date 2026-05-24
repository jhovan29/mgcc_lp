export type ScriptureVerse = {
  text: string;
  reference: string;
  emphasis?: boolean;
};

export type GospelSlide = {
  step: number;
  title: string;
  summary: string;
  scriptures: ScriptureVerse[];
};

export const GOSPEL_FLOW = [
  "Sinners",
  "Sin",
  "Death",
  "Christ Died",
  "Christ Rose",
  "Faith",
  "Eternal Life",
] as const;

export const GOSPEL_SLIDES: GospelSlide[] = [
  {
    step: 1,
    title: "God Created Us for Himself",
    summary: "God made humanity to know Him and live in fellowship with Him.",
    scriptures: [
      {
        text: '"So God created man in his own image, in the image of God created he him; male and female created he them."',
        reference: "Genesis 1:27",
      },
      {
        text: '"Jesus said unto him, Thou shalt love the Lord thy God with all thy heart, and with all thy soul, and with all thy mind."',
        reference: "Matthew 22:37",
      },
    ],
  },
  {
    step: 2,
    title: "All People Are Sinners",
    summary: "Every person has sinned against God and fallen short of His holiness.",
    scriptures: [
      {
        text: '"For all have sinned, and come short of the glory of God."',
        reference: "Romans 3:23",
      },
      {
        text: '"As it is written, There is none righteous, no, not one."',
        reference: "Romans 3:10",
      },
      {
        text: 'Sin separates us from God. "But your iniquities have separated between you and your God, and your sins have hid his face from you, that he will not hear."',
        reference: "Isaiah 59:2",
        emphasis: true,
      },
    ],
  },
  {
    step: 3,
    title: "The Penalty of Sin Is Death",
    summary: "Sin brings spiritual death and eternal judgment.",
    scriptures: [
      {
        text: '"For the wages of sin is death; but the gift of God is eternal life through Jesus Christ our Lord."',
        reference: "Romans 6:23",
      },
      {
        text: '"And death and hell were cast into the lake of fire. This is the second death."',
        reference: "Revelation 20:14",
      },
      {
        text: 'No amount of good works can save us. "Not by works of righteousness which we have done, but according to his mercy he saved us, by the washing of regeneration, and renewing of the Holy Ghost."',
        reference: "Titus 3:5",
        emphasis: true,
      },
    ],
  },
  {
    step: 4,
    title: "God Loves Us Despite Our Sin",
    summary: "Even while humanity was lost, God showed His love.",
    scriptures: [
      {
        text: '"But God commendeth his love toward us, in that, while we were yet sinners, Christ died for us."',
        reference: "Romans 5:8",
      },
      {
        text: '"For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life."',
        reference: "John 3:16",
      },
    ],
  },
  {
    step: 5,
    title: "Jesus Christ Is the Only Savior",
    summary: "Jesus is God manifested in the flesh, sent to save sinners.",
    scriptures: [
      {
        text: '"And the Word was made flesh, and dwelt among us, (and we beheld his glory, the glory as of the only begotten of the Father,) full of grace and truth."',
        reference: "John 1:14",
      },
      {
        text: '"For there is one God, and one mediator between God and men, the man Christ Jesus."',
        reference: "1 Timothy 2:5",
      },
      {
        text: 'Jesus lived without sin. "Who did no sin, neither was guile found in his mouth."',
        reference: "1 Peter 2:22",
      },
    ],
  },
  {
    step: 6,
    title: "Christ Died for Our Sins",
    summary: "Jesus willingly died on the cross to pay the price for sin.",
    scriptures: [
      {
        text: '"For I delivered unto you first of all that which I also received, how that Christ died for our sins according to the scriptures."',
        reference: "1 Corinthians 15:3",
      },
      {
        text: '"Who his own self bare our sins in his own body on the tree, that we, being dead to sins, should live unto righteousness: by whose stripes ye were healed."',
        reference: "1 Peter 2:24",
      },
      {
        text: '"But he was wounded for our transgressions, he was bruised for our iniquities: the chastisement of our peace was upon him; and with his stripes we are healed."',
        reference: "Isaiah 53:5",
      },
    ],
  },
  {
    step: 7,
    title: "Jesus Rose Again",
    summary: "The resurrection proves Christ conquered sin and death.",
    scriptures: [
      {
        text: '"He is not here: for he is risen, as he said. Come, see the place where the Lord lay."',
        reference: "Matthew 28:6",
      },
      {
        text: '"That if thou shalt confess with thy mouth the Lord Jesus, and shalt believe in thine heart that God hath raised him from the dead, thou shalt be saved."',
        reference: "Romans 10:9",
      },
    ],
  },
  {
    step: 8,
    title: "Salvation Is by Grace Through Faith",
    summary: "We are saved by trusting in Jesus Christ, not by earning salvation.",
    scriptures: [
      {
        text: '"For by grace are ye saved through faith; and that not of yourselves: it is the gift of God: Not of works, lest any man should boast."',
        reference: "Ephesians 2:8–9",
      },
      {
        text: '"And they said, Believe on the Lord Jesus Christ, and thou shalt be saved, and thy house."',
        reference: "Acts 16:31",
      },
    ],
  },
  {
    step: 9,
    title: "Repent and Believe the Gospel",
    summary: "God calls people to turn from sin and trust in Christ.",
    scriptures: [
      {
        text: '"Now after that John was put in prison, Jesus came into Galilee, preaching the gospel of the kingdom of God, And saying, The time is fulfilled, and the kingdom of God is at hand: repent ye, and believe the gospel."',
        reference: "Mark 1:15",
      },
      {
        text: '"For whosoever shall call upon the name of the Lord shall be saved."',
        reference: "Romans 10:13",
      },
    ],
  },
  {
    step: 10,
    title: "The Believer Receives New Life",
    summary: "Those who trust Christ are forgiven and made children of God.",
    scriptures: [
      {
        text: '"Therefore if any man be in Christ, he is a new creature: old things are passed away; behold, all things are become new."',
        reference: "2 Corinthians 5:17",
      },
      {
        text: '"But as many as received him, to them gave he power to become the sons of God, even to them that believe on his name."',
        reference: "John 1:12",
      },
      {
        text: '"There is therefore now no condemnation to them which are in Christ Jesus, who walk not after the flesh, but after the Spirit."',
        reference: "Romans 8:1",
      },
    ],
  },
];

export const HOPE_VERSES = [
  {
    text: '"And this is the promise that he hath promised us, even eternal life."',
    reference: "1 John 2:25",
  },
  {
    text: '"Let not your heart be troubled: ye believe in God, believe also in me. In my Father\'s house are many mansions: if it were not so, I would have told you. I go to prepare a place for you. And if I go and prepare a place for you, I will come again, and receive you unto myself; that where I am, there ye may be also."',
    reference: "John 14:1–3",
  },
  {
    text: '"And God shall wipe away all tears from their eyes; and there shall be no more death, neither sorrow, nor crying, neither shall there be any more pain: for the former things are passed away."',
    reference: "Revelation 21:4",
  },
] as const;

export const SUMMARY_FLOW = [
  "Sinners",
  "Sin",
  "Death",
  "Christ Died",
  "Christ Rose Again",
  "Faith in Jesus",
  "Forgiveness & Eternal Life",
] as const;
