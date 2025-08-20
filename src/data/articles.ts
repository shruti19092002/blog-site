import covidImage from "@/assets/covid-vaccination.jpg";
import nflImage from "@/assets/nfl-coach.jpg";
import koreanPresidentImage from "@/assets/korean-president.jpg";
import remoteWorkImage from "@/assets/remote-work.jpg";

export interface Article {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  image: string;
  slug: string;
  featured?: boolean;
}

export const articles: Article[] = [
  {
    id: "1",
    title: "The country in which nearly no one is vaccinated for covid-19",
    excerpt: "The cdc has struggled to degree and determine who's completely vaccinated against covid-19. Most these days, it includes people who've received their initial series plus at least one booster shot...",
    content: "The CDC has struggled to define and determine who's completely vaccinated against COVID-19. Most these days, it includes people who've received their initial series plus at least one booster shot. However, there remains one country where vaccination rates are extraordinarily low, presenting unique challenges for global health initiatives. This comprehensive analysis explores the factors contributing to this situation and the implications for worldwide pandemic response efforts.",
    date: "2023-12-25",
    image: covidImage,
    slug: "covid-vaccination-country",
    featured: true
  },
  {
    id: "2",
    title: "Terry Bradshaw has 'no appreciate' for NFL head instruct",
    excerpt: "It is safe to say that terry bradshaw might not be getting a christmas card from a certain nfl head coach this year. The former Pittsburgh Steelers quarterback...",
    content: "It is safe to say that Terry Bradshaw might not be getting a Christmas card from a certain NFL head coach this year. The former Pittsburgh Steelers quarterback and current Fox Sports analyst has made headlines with his latest comments about coaching strategies in the modern NFL. His critique of contemporary coaching methods has sparked debate across the football community.",
    date: "2023-12-25",
    image: nflImage,
    slug: "terry-bradshaw-nfl-coach"
  },
  {
    id: "3",
    title: "Yoon's approval score inches as much as 38.8 pct: poll",
    excerpt: "Seoul, dec. 24 (yonhap) — president yoon suk yeol's approval rating inched up from the previous week to 38.8 percent, according to a weekly poll released sunday...",
    content: "Seoul, Dec. 24 (Yonhap) — President Yoon Suk Yeol's approval rating inched up from the previous week to 38.8 percent, according to a weekly poll released Sunday. The slight increase comes amid ongoing political developments and policy initiatives that have captured public attention. Political analysts suggest this modest uptick reflects changing public sentiment regarding the administration's recent policy decisions.",
    date: "2023-12-24",
    image: koreanPresidentImage,
    slug: "yoon-approval-rating-poll"
  },
  {
    id: "4",
    title: "Gen Z is a lonely way to 'bendy' remote work, falling at the back of",
    excerpt: "The youngest generation in the workforce is struggling to adapt to flexible remote work arrangements, with many reporting feelings of isolation and disconnection...",
    content: "The youngest generation in the workforce is struggling to adapt to flexible remote work arrangements, with many reporting feelings of isolation and disconnection from their colleagues and company culture. Despite being digital natives, Gen Z workers are finding that remote work presents unique challenges that affect their professional development and mental health. This comprehensive study examines the factors contributing to this phenomenon and potential solutions.",
    date: "2023-12-23",
    image: remoteWorkImage,
    slug: "gen-z-remote-work-challenges"
  },
  {
    id: "5",
    title: "Pluto television provides three new undeniably laugh channels to its lineup",
    excerpt: "The free streaming service continues to expand its content offerings with the addition of three comedy-focused channels designed to entertain viewers around the clock...",
    content: "The free streaming service continues to expand its content offerings with the addition of three comedy-focused channels designed to entertain viewers around the clock. These new additions represent Pluto TV's commitment to providing diverse, high-quality entertainment options for its growing user base.",
    date: "2023-12-22",
    image: remoteWorkImage, // Using placeholder image
    slug: "pluto-tv-comedy-channels"
  },
  {
    id: "6",
    title: "'Simply as critical as energy or water': Biden says country will spend $42 billion to offer 'all of us in the US get admission to the internet by means of 2030'",
    excerpt: "President Biden announced a comprehensive plan to ensure universal internet access across the United States, comparing internet connectivity to essential utilities...",
    content: "President Biden announced a comprehensive plan to ensure universal internet access across the United States, comparing internet connectivity to essential utilities like electricity and water. The $42 billion investment aims to bridge the digital divide and ensure that all Americans have access to high-speed internet by 2030.",
    date: "2023-12-21",
    image: koreanPresidentImage, // Using placeholder image
    slug: "biden-internet-access-plan"
  }
];