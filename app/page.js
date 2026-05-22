import HomeHeroSlider from "../components/HomeHeroSlider";
import HealthBeautyShowcase from "../components/HealthBeautyShowcase";
import HomeSections from "../components/HomeSections";
import LatestNewsTabs from "../components/LatestNewsTabs";
import MusicShowcaseCarousel from "../components/MusicShowcaseCarousel";
import ObsokCarousel from "../components/ObsokCarousel";
import PromoLandscapeSlider from "../components/PromoLandscapeSlider";
import PromoPortraitSlider from "../components/PromoPortraitSlider";
import { SiteFooter, SiteHeader } from "../components/SiteChrome";
import StoryImage from "../components/StoryImage";
import VanayeatraSection from "../components/VanayeatraSection";
import {
  getDatedSectionArticles,
  getLatestNewsTabGroups,
  getMovies,
  getSectionArticles,
  getTvShowEpisodes
} from "../lib/infotainment-api";

const heroSlides = [
  {
    tag: "#AMS INFOTAINMENT",
    title: "ទំព័រមុខ Infotainment ថ្មី",
    subtitle: "រចនាបថទាន់សម័យ និងស្អាត",
    description:
      "ប្លង់ Next.js ដែលអាចភ្ជាប់ជាមួយ WordPress API បាន និងរៀបចំ section សំខាន់ៗឲ្យងាយកែប្រែ។",
    image: "https://s3.ams.com.kh/infotainment/2026/04/bg.webp",
    href: "/category/all-news",
    ctaLabel: "មើលបន្ថែម",
    metaLabel: "APSARA ENTERTAINMENT"
  },
  {
    tag: "#Program Highlight",
    title: "រឿងពិត",
    subtitle: "ជាកម្មវិធីដែលប្រមូលផ្ដុំរឿងរ៉ាវ និងប្រវត្តិពិសេស",
    description:
      "ជាកម្មវិធីដែលប្រមូលផ្ដុំរឿងរ៉ាវ និងប្រវត្តិពិសេសពីសិល្បករ សិល្បការិនី និងមាតិកាកម្សាន្តពេញនិយមនៅជុំវិញពិភពលោក។",
    image: "https://s3.ams.com.kh/infotainment/2025/06/01_INFLT005-CAN_E01.jpg",
    href: "/program/reaction",
    ctaLabel: "ទស្សនា",
    metaLabel: "FEATURED PROGRAM"
  },
  {
    tag: "#Brand Promotion",
    title: "One Minute Wellness",
    subtitle: "សុខភាព និងសម្រស់ប្រចាំថ្ងៃ",
    description:
      "កម្មវិធីសុខភាពប្រចាំថ្ងៃ ដែលនាំមកនូវវិធីសាស្ត្រថែទាំសុខភាព និងការព្យាបាលដ៏ងាយស្រួលក្នុងរៀងរាល់ថ្ងៃ។",
    image: "https://s3.ams.com.kh/infotainment/2025/06/01_INFMS006-CAN-1-1.jpg",
    href: "/category/life-style-health-and-beauty-news",
    ctaLabel: "មើលបន្ថែម",
    metaLabel: "PROMOTION"
  }
];

const fourUpSection = [
  {
    title: "រដូវភ្លៀងមកដល់ អ្នកមានកូនតូច អាចប្រើវិធីសាស្ត្រទាំង ៥ នេះ ដេញមូសតាមបែបធម្មជាតិ",
    tone: "mint",
    image: "https://s3.ams.com.kh/infotainment/2026/05/Untitled-3-26-16.png",
    meta: "ជីវិតនិងសង្គម, សុខភាពនិងសម្រស់, ព័ត៌មានថ្មី",
    date: "09/04/2026"
  },
  {
    title: "ត្រឹម ២០២៥ មួយឆ្នាំ G-Dragon រកចំណូលបានជាង ៤៤ លានដុល្លារ",
    tone: "blue",
    image: "https://s3.ams.com.kh/infotainment/2026/05/GD.png",
    meta: "ព័ត៌មានកម្សាន្ត, សង្គមសិល្បៈ, បទយកការណ៍",
    date: "08/04/2026"
  },
  {
    title: "ពេលវេលាទាំង ៥ ដែលអ្នកមិនគួរងូតទឹក ព្រោះអាចមានផលប៉ះពាល់ដល់សុខភាព",
    tone: "sky",
    image: "https://s3.ams.com.kh/infotainment/2026/05/bath.png",
    meta: "សុខភាពនិងសម្រស់, បំណិនជីវិត, ព័ត៌មានថ្មី",
    date: "10/03/2026"
  },
  {
    title: "K-POP Update ប្រចាំសប្តាហ៍ សម្រាប់អ្នកចូលចិត្តតាមដានព្រឹត្តិការណ៍ថ្មីៗ",
    tone: "indigo",
    image: "https://s3.ams.com.kh/infotainment/2026/05/k-pop.png",
    meta: "ព័ត៌មានកម្សាន្ត, សង្គមសិល្បៈ, ព័ត៌មានថ្មី",
    date: "19/08/2025"
  }
];

const bannerImages = {
  lifestylePromo: "https://s3.ams.com.kh/infotainment/2025/07/Milk-2.jpg",
  jungle: "https://s3.ams.com.kh/infotainment/2025/06/01_INFLT005-CAN_E01.jpg",
  milkPromo: "https://s3.ams.com.kh/infotainment/2025/03/BG-H.jpg"
};

const featuredProgramPromoSlides = [
  {
    image: bannerImages.milkPromo,
    alt: "O'More Fresh Milk full landscape promotional banner",
    href: "https://web.facebook.com/omoremilk",
    external: true
  },
  {
    image:
      "https://s3.ams.com.kh/infotainment/2021/10/01_VANNA_YEATRA_COVER_4447px-X-1000px_OCT-11-scaled.jpg",
    alt: "វនយាត្រា program banner",
    href: "/program/vanna-yeatra"
  }
];

const vanayeatraTopBannerSlides = [
  {
    image: bannerImages.milkPromo,
    alt: "O'More Fresh Milk promotional banner",
    href: "https://web.facebook.com/omoremilk",
    external: true
  }
];

const obsokSidePromoSlides = [
  {
    image: "https://s3.ams.com.kh/infotainment/2026/01/BG.jpg",
    href: "https://www.lolc.com.kh/",
    external: true,
    alt: "LOLC promotional portrait banner"
  },
  {
    image: "https://s3.ams.com.kh/education/2021/05/390px_x_660px.png",
    href: "https://web.facebook.com/omoremilk",
    external: true,
    alt: "O'More Fresh Milk portrait banner"
  }
];

const HEALTH_CATEGORY_HREF = "/category/life-style-health-and-beauty-news";
const ONE_MINUTE_FOR_HEALTH_TV_SHOW_ID = 14570;
const OBSOK_TV_SHOW_ID = 14512;

const exerciseCardsFallback = [
  {
    episode: "S1:E12",
    title: "មួយនាទីដើម្បីបំបាត់ភាពជ្រួញ",
    href: "/program/digital/1-minute-for-health/s1e12",
    image: "https://s3.ams.com.kh/infotainment/2021/09/01_%E1%9E%98%E1%9E%BD%E1%9E%99%E1%9E%93%E1%9E%B6%E1%9E%91%E1%9E%B8%E1%9E%8A%E1%9E%BE%E1%9E%98%E1%9F%92%E1%9E%94%E1%9E%B8%E1%9E%94%E1%9F%86%E1%9E%94%E1%9E%B6%E1%9E%8F%E1%9F%8B%E1%9E%97%E1%9E%B6%E1%9E%96%E1%9E%87%E1%9F%92%E1%9E%9A%E1%9E%BD%E1%9E%89_PROFILE.jpg"
  },
  {
    episode: "S1:E10",
    title: "មួយនាទីដើម្បីរាងកាយសមសួន",
    href: "/program/digital/1-minute-for-health/s1e10",
    image: "https://s3.ams.com.kh/infotainment/2021/09/01_%E1%9E%98%E1%9E%BD%E1%9E%99%E1%9E%93%E1%9E%B6%E1%9E%91%E1%9E%B8%E1%9E%8A%E1%9E%BE%E1%9E%98%E1%9F%92%E1%9E%94%E1%9E%B8%E1%9E%9A%E1%9E%B6%E1%9E%84%E1%9E%80%E1%9E%B6%E1%9E%99%E1%9E%9F%E1%9E%98%E1%9E%9F%E1%9E%BD%E1%9E%93_PROFILE.jpg"
  },
  {
    episode: "S1:E7",
    title: "មួយនាទីដើម្បីបំបាត់ឈឺខ្នងចង្កេះ",
    href: "/program/digital/1-minute-for-health/s1e7",
    image: "https://s3.ams.com.kh/infotainment/2021/09/01_%E1%9E%98%E1%9E%BD%E1%9E%99%E1%9E%93%E1%9E%B6%E1%9E%91%E1%9E%B8%E1%9E%8A%E1%9E%BE%E1%9E%98%E1%9F%92%E1%9E%94%E1%9E%B8%E1%9E%94%E1%9F%86%E1%9E%94%E1%9E%B6%E1%9E%8F%E1%9F%8B%E1%9E%88%E1%9E%BA%E1%9E%81%E1%9F%92%E1%9E%93%E1%9E%84-%E1%9E%93%E1%9E%B7%E1%9E%84%E1%9E%85%E1%9E%84%E1%9F%92%E1%9E%80%E1%9F%81%E1%9F%87_PROFILE.jpg"
  },
  {
    episode: "S1:E6",
    title: "មួយនាទីដើម្បីបំបាត់ឈឺក្បាល",
    href: "/program/digital/1-minute-for-health/s1e6",
    image: "https://s3.ams.com.kh/infotainment/2021/09/01_%E1%9E%98%E1%9E%BD%E1%9E%99%E1%9E%93%E1%9E%B6%E1%9E%91%E1%9E%B8%E1%9E%8A%E1%9E%BE%E1%9E%98%E1%9F%92%E1%9E%94%E1%9E%B8%E1%9E%94%E1%9F%86%E1%9E%94%E1%9E%B6%E1%9E%8F%E1%9F%8B%E1%9E%88%E1%9E%BA%E1%9E%80%E1%9F%92%E1%9E%94%E1%9E%B6%E1%9E%9B_PROFILE.jpg"
  },
  {
    episode: "S1:E5",
    title: "មួយនាទីដើម្បីជួយអោយចង្កេះតូច",
    href: "/program/digital/1-minute-for-health/s1e5",
    image: "https://s3.ams.com.kh/infotainment/2021/09/01_%E1%9E%98%E1%9E%BD%E1%9E%99%E1%9E%93%E1%9E%B6%E1%9E%91%E1%9E%B8%E1%9E%8A%E1%9E%BE%E1%9E%98%E1%9F%92%E1%9E%94%E1%9E%B8%E1%9E%85%E1%9E%84%E1%9F%92%E1%9E%80%E1%9F%81%E1%9F%87%E1%9E%8F%E1%9E%BC%E1%9E%85_PROFILE.jpg"
  },
  {
    episode: "S1:E4",
    title: "មួយនាទីដើម្បីដៃស្រឡូនស្អាត",
    href: "/program/digital/1-minute-for-health/s1e4",
    image: "https://s3.ams.com.kh/infotainment/2021/09/01_%E1%9E%98%E1%9E%BD%E1%9E%99%E1%9E%93%E1%9E%B6%E1%9E%91%E1%9E%B8%E1%9E%8A%E1%9E%BE%E1%9E%98%E1%9F%92%E1%9E%94%E1%9E%B8%E1%9E%8A%E1%9F%83%E1%9E%9F%E1%9F%92%E1%9E%9A%E1%9E%A1%E1%9E%BC%E1%9E%93%E1%9E%9F%E1%9F%92%E1%9E%A2%E1%9E%B6%E1%9E%8F_PROFILE.jpg"
  },
  {
    episode: "S1:E11",
    title: "មួយនាទីដើម្បីសម្រកខ្លាញ់ដើមដៃ និងចង្កេះ",
    href: "/program/digital/1-minute-for-health/s1e11",
    image: "https://s3.ams.com.kh/infotainment/2021/09/01_%E1%9E%98%E1%9E%BD%E1%9E%99%E1%9E%93%E1%9E%B6%E1%9E%91%E1%9E%B8%E1%9E%8A%E1%9E%BE%E1%9E%98%E1%9F%92%E1%9E%94%E1%9E%B8%E1%9E%9F%E1%9E%98%E1%9F%92%E1%9E%9A%E1%9E%80%E1%9E%81%E1%9F%92%E1%9E%9B%E1%9E%B6%E1%9E%89%E1%9F%8B%E1%9E%8A%E1%9E%BE%E1%9E%98%E1%9E%8A%E1%9F%83-%E1%9E%93%E1%9E%B7%E1%9E%84%E1%9E%85%E1%9E%84%E1%9F%92%E1%9E%80%E1%9F%81%E1%9F%87_PROFILE.jpg"
  },
  {
    episode: "S1:E9",
    title: "មួយនាទីដើម្បីបំបាត់ស្រ្ដេស",
    href: "/program/digital/1-minute-for-health/s1e9",
    image: "https://s3.ams.com.kh/infotainment/2021/09/01_%E1%9E%98%E1%9E%BD%E1%9E%99%E1%9E%93%E1%9E%B6%E1%9E%91%E1%9E%B8%E1%9E%8A%E1%9E%BE%E1%9E%98%E1%9F%92%E1%9E%94%E1%9E%B8%E1%9E%94%E1%9F%86%E1%9E%94%E1%9E%B6%E1%9E%8F%E1%9F%8B%E1%9E%9F%E1%9F%92%E1%9E%9A%E1%9F%92%E1%9E%8A%E1%9F%81%E1%9E%9F_PROFILE.jpg"
  },
  {
    episode: "S1:E8",
    title: "មួយនាទីដើម្បីបំបាត់រោយក",
    href: "/program/digital/1-minute-for-health/s1e8",
    image: "https://s3.ams.com.kh/infotainment/2021/09/01_%E1%9E%98%E1%9E%BD%E1%9E%99%E1%9E%93%E1%9E%B6%E1%9E%91%E1%9E%B8%E1%9E%8A%E1%9E%BE%E1%9E%98%E1%9F%92%E1%9E%94%E1%9E%B8%E1%9E%94%E1%9F%86%E1%9E%94%E1%9E%B6%E1%9E%8F%E1%9F%8B%E1%9E%9A%E1%9E%BD%E1%9E%99%E1%9E%80_PROFILE.jpg"
  },
  {
    episode: "S1:E3",
    title: "មួយនាទីដើម្បីគេងលក់ស្រួល",
    href: "/program/digital/1-minute-for-health/s1e3",
    image: "https://s3.ams.com.kh/infotainment/2021/09/02_%E1%9E%98%E1%9E%BD%E1%9E%99%E1%9E%93%E1%9E%B6%E1%9E%91%E1%9E%B8%E1%9E%8A%E1%9E%BE%E1%9E%98%E1%9F%92%E1%9E%94%E1%9E%B8%E1%9E%82%E1%9F%81%E1%9E%84%E1%9E%9B%E1%9E%80%E1%9F%8B%E1%9E%9F%E1%9F%92%E1%9E%9A%E1%9E%BD%E1%9E%9B_PROFILE.jpg"
  },
  {
    episode: "S1:E2",
    title: "មួយនាទីដើម្បីគូថស្អាត",
    href: "/program/digital/1-minute-for-health/s1e2",
    image: "https://s3.ams.com.kh/infotainment/2021/09/02_%E1%9E%98%E1%9E%BD%E1%9E%99%E1%9E%93%E1%9E%B6%E1%9E%91%E1%9E%B8%E1%9E%8A%E1%9E%BE%E1%9E%98%E1%9F%92%E1%9E%94%E1%9E%B8%E1%9E%82%E1%9E%BC%E1%9E%90%E1%9E%9F%E1%9F%92%E1%9E%A2%E1%9E%B6%E1%9E%8F_PROFILE.jpg"
  },
  {
    episode: "S1:E1",
    title: "មួយនាទីដើម្បីក្បាលពោះរាបស្មើ",
    href: "/program/digital/1-minute-for-health/s1e1",
    image: "https://s3.ams.com.kh/infotainment/2021/09/04_%E1%9E%98%E1%9E%BD%E1%9E%99%E1%9E%93%E1%9E%B6%E1%9E%91%E1%9E%B8%E1%9E%92%E1%9F%92%E1%9E%9C%E1%9E%BE%E1%9E%B1%E1%9F%92%E1%9E%99%E1%9E%80%E1%9F%92%E1%9E%94%E1%9E%B6%E1%9E%9B%E1%9E%96%E1%9F%84%E1%9F%87%E1%9E%9A%E1%9E%B6%E1%9E%94%E1%9E%9F%E1%9F%92%E1%9E%98%E1%9E%BE_PROFILE.jpg"
  }
];

const healthBeautyAds = [
  {
    brand: "LOLC",
    title: "មិនត្រឹមតែយានយន្តថ្មី",
    copy: "ទោះជាយានយន្តកំពុងប្រើប្រាស់ ក៏អាចយកកាតគ្រីមក អិលអូអិលស៊ី ដើម្បីទទួលបានប្រាក់កម្ចី",
    href: "https://www.lolc.com.kh/",
    image: "https://s3.ams.com.kh/infotainment/2026/01/BG.jpg"
  },
  {
    brand: "OMORE",
    title: "Fresh Milk",
    copy: "រសជាតិទឹកដោះគោស្រស់ បន្ថែមពិសេសសម្រាប់គ្រួសារ និងពេលសម្រាករបស់អ្នក",
    href: "https://web.facebook.com/omoremilk",
    image: "https://s3.ams.com.kh/education/2021/05/390px_x_660px.png"
  }
];

const diyCardsFallback = [
  {
    episode: "S1:E58",
    title: "DIY កន្រ្តកពីខ្សែពួរ",
    href: "/program/digital/obsok/s1e58",
    image: "https://s3.ams.com.kh/infotainment/2022/04/02_PROGRAM_OBSOK_65_DIY_%E1%9E%80%E1%9E%93%E1%9F%92%E1%9E%9A%E1%9F%92%E1%9E%8F%E1%9E%80%E1%9E%96%E1%9E%B8%E1%9E%81%E1%9F%92%E1%9E%9F%E1%9F%82%E1%9E%96%E1%9E%BD%E1%9E%9A_WEB_PROFILE.jpg"
  },
  {
    episode: "S1:E44",
    title: "របៀបធ្វើស្ករគ្រាប់Squid game",
    href: "/program/digital/obsok/s1e44",
    image: "https://s3.ams.com.kh/infotainment/2022/03/02_PROGRAM_OBSOK__51_%E1%9E%9A%E1%9E%94%E1%9F%80%E1%9E%94%E1%9E%92%E1%9F%92%E1%9E%9C%E1%9E%BE%E1%9E%9F%E1%9F%92%E1%9E%80%E1%9E%9A%E1%9E%82%E1%9F%92%E1%9E%9A%E1%9E%B6%E1%9E%94%E1%9F%8Bsquid-gameWEB-PROFILE.jpg"
  },
  {
    episode: "S1:E62",
    title: "របៀបបត់ខោអាវឲ្យមានសណ្តាប់ធ្នាប់",
    href: "/program/digital/obsok/s1e62",
    image: "https://s3.ams.com.kh/infotainment/2023/01/01_PROGRAM_OBSOK_69_%E1%9E%9A%E1%9E%94%E1%9F%80%E1%9E%94%E1%9E%94%E1%9E%8F%E1%9F%8B%E1%9E%81%E1%9F%84%E1%9E%A2%E1%9E%B6%E1%9E%9C%E1%9E%B2%E1%9F%92%E1%9E%99%E1%9E%98%E1%9E%B6%E1%9E%93%E1%9E%9F%E1%9E%8E%E1%9F%92%E1%9E%8F%E1%9E%B6%E1%9E%94%E1%9F%8B%E1%9E%92%E1%9F%92%E1%9E%93%E1%9E%B6%E1%9E%94%E1%9F%8B_WEB_PROFILEpsb.jpg"
  },
  {
    episode: "S1:E61",
    title: "វិធីធ្វើក្រួចឆ្មាទឹកឃ្មុំ",
    href: "/program/digital/obsok/s1e61",
    image: "https://s3.ams.com.kh/infotainment/2022/04/01_PROGRAM_OBSOK_68_%E1%9E%9C%E1%9E%B7%E1%9E%92%E1%9E%B8%E1%9E%92%E1%9F%92%E1%9E%9C%E1%9E%BE%E1%9E%80%E1%9F%92%E1%9E%9A%E1%9E%BC%E1%9E%85%E1%9E%86%E1%9F%92%E1%9E%98%E1%9E%B6%E1%9E%91%E1%9E%B9%E1%9E%80%E1%9E%83%E1%9F%92%E1%9E%98%E1%9E%BB%E1%9F%86_WEB_PROFILE.jpg"
  },
  {
    episode: "S1:E60",
    title: "បត់ក្រដាសធ្វើដើមគ្រិះស្មាស់",
    href: "/program/digital/obsok/s1e60",
    image: "https://s3.ams.com.kh/infotainment/2022/04/02_PROGRAM_OBSOK_67_%E1%9E%94%E1%9E%8F%E1%9F%8B%E1%9E%80%E1%9F%92%E1%9E%9A%E1%9E%8A%E1%9E%B6%E1%9E%9F%E1%9E%92%E1%9F%92%E1%9E%9C%E1%9E%BE%E1%9E%96%E1%9F%92%E1%9E%9A%E1%9E%B7%E1%9E%9B_%E1%9E%93%E1%9E%B7%E1%9E%84%E1%9E%8A%E1%9E%BE%E1%9E%98%E1%9E%82%E1%9F%92%E1%9E%9A%E1%9E%B7%E1%9F%87%E1%9E%9F%E1%9F%92%E1%9E%98%E1%9E%B6%E1%9E%9F_WEB_PROFILE.jpg"
  },
  {
    episode: "S1:E59",
    title: "បត់ក្រដាសធ្វើថង់កាដូ",
    href: "/program/digital/obsok/s1e59",
    image: "https://s3.ams.com.kh/infotainment/2022/04/03_PROGRAM_OBSOK_66_%E1%9E%94%E1%9E%8F%E1%9F%8B%E1%9E%80%E1%9F%92%E1%9E%9A%E1%9E%8A%E1%9E%B6%E1%9E%9F%E1%9E%92%E1%9F%92%E1%9E%9C%E1%9E%BE%E1%9E%90%E1%9E%84%E1%9F%8B%E1%9E%80%E1%9E%B6%E1%9E%8A%E1%9E%BC_WEB_PROFILE.jpg"
  },
  {
    episode: "S1:E55",
    title: "ដំឡូងបារាំងរឺស័របំពង",
    href: "/program/digital/obsok/s1e55",
    image: "https://s3.ams.com.kh/infotainment/2022/04/02_PROGRAM_OBSOK_62_%E1%9E%8A%E1%9F%86%E1%9E%A1%E1%9E%BC%E1%9E%84%E1%9E%94%E1%9E%B6%E1%9E%9A%E1%9E%B6%E1%9F%86%E1%9E%84%E1%9E%9A%E1%9E%BA%E1%9E%9F%E1%9F%90%E1%9E%9A%E1%9E%94%E1%9F%86%E1%9E%96%E1%9E%84_WEB_PROFILE.jpg"
  },
  {
    episode: "S1:E54",
    title: "របៀបបត់ក្រដាសខ្ចប់កាដូ",
    href: "/program/digital/obsok/s1e54",
    image: "https://s3.ams.com.kh/infotainment/2022/04/01_PROGRAM_OBSOK_61_%E1%9F%A2%E1%9E%9A%E1%9E%94%E1%9F%80%E1%9E%94%E1%9E%94%E1%9E%8F%E1%9F%8B%E1%9E%80%E1%9F%92%E1%9E%9A%E1%9E%8A%E1%9E%B6%E1%9E%9F%E1%9E%81%E1%9F%92%E1%9E%85%E1%9E%94%E1%9F%8B%E1%9E%80%E1%9E%B6%E1%9E%8A%E1%9E%BC_WEB_PROFILE.jpg"
  },
  {
    episode: "S1:E53",
    title: "DIY ស៊ុមរូបថត",
    href: "/program/digital/obsok/s1e53",
    image: "https://s3.ams.com.kh/infotainment/2022/04/01_PROGRAM_OBSOK_60_DIY-%E1%9E%9F%E1%9F%8A%E1%9E%BB%E1%9E%98%E1%9E%9A%E1%9E%BC%E1%9E%94%E1%9E%90%E1%9E%8F_WEB_PROFILE.jpg"
  },
  {
    episode: "S1:E52",
    title: "នំបុ័ង Hotdog ចង្កាក់",
    href: "/program/digital/obsok/s1e52",
    image: "https://s3.ams.com.kh/infotainment/2022/03/01_PROGRAM_OBSOK_59_%E1%9E%93%E1%9F%86%E1%9E%94%E1%9F%89%E1%9F%90%E1%9E%84%E1%9E%A0%E1%9E%8F%E1%9E%8A%E1%9E%80%E1%9E%85%E1%9E%84%E1%9F%92%E1%9E%80%E1%9E%B6%E1%9E%80%E1%9F%8B_WEB_PROFILE.jpg"
  },
  {
    episode: "S1:E51",
    title: "ដេរម៉ាសធ្វើកៅស៊ូចងសក់",
    href: "/program/digital/obsok/s1e51",
    image: "https://s3.ams.com.kh/infotainment/2022/03/01_PROGRAM_OBSOK_58_%E1%9E%8A%E1%9F%81%E1%9E%9A%E1%9E%98%E1%9F%89%E1%9E%B6%E1%9E%9F%E1%9E%92%E1%9F%92%E1%9E%9C%E1%9E%BE%E1%9E%80%E1%9F%85%E1%9E%9F%E1%9F%8A%E1%9E%BC%E1%9E%85%E1%9E%84%E1%9E%9F%E1%9E%80%E1%9F%8B_WEB_PROFILE.jpg"
  },
  {
    episode: "S1:E50",
    title: "ច្នៃធ្វើល្ពៅHalloween",
    href: "/program/digital/obsok/s1e50",
    image: "https://s3.ams.com.kh/infotainment/2022/03/02_PROGRAM_OBSOK_57_%E1%9E%85%E1%9F%92%E1%9E%93%E1%9F%83%E1%9E%92%E1%9F%92%E1%9E%9C%E1%9E%BE%E1%9E%9B%E1%9F%92%E1%9E%96%E1%9F%85Halloween_WEB_PROFILE.jpg"
  }
];

const musicCards = [
  { year: "2025", title: "Learn The World", tone: "lime", image: "https://s3.ams.com.kh/infotainment/2025/11/01_LNTW_PWPF-150x225.jpg" },
  { year: "2025", title: "ជ្រុងមួយនៃភ្នំពេញ", tone: "amber", image: "https://s3.ams.com.kh/infotainment/2025/08/Program-Web-Profile-3-150x225.jpg" },
  { year: "2025", title: "ក្លឹបស្នេហ៍", tone: "purple", image: "https://s3.ams.com.kh/infotainment/2025/02/01_CSNS01_PWPF-150x225.jpg" },
  { year: "2025", title: "មេនាំរឿង", tone: "orange", image: "https://s3.ams.com.kh/infotainment/2025/02/01_MOTS01_PWPF-3-150x225.jpg" },
  { year: "2023", title: "អាថ៌កំបាំងក្រោមមេឃ", tone: "yellow", image: "https://s3.ams.com.kh/infotainment/2025/02/01_MYSSO2_PWPF-150x225.jpg" },
  { year: "2024", title: "អូនខ្លាច", tone: "red", image: "https://s3.ams.com.kh/infotainment/2024/10/01_FECUS01_PWPF-150x225.jpg" },
  { year: "2022", title: "Slot Khmer", tone: "violet", image: "/image/slot-khmer.svg" },
  { year: "2022", title: "MoMo", tone: "rose", image: "/image/momo.svg" }
];

const ranking = [
  { year: "2025", title: "Learn The World" },
  { year: "2025", title: "ជ្រុងមួយនៃភ្នំពេញ" },
  { year: "2025", title: "ក្លឹបស្នេហ៍" },
  { year: "2025", title: "មេនាំរឿង" },
  { year: "2023", title: "អាថ៌កំបាំងក្រោមមេឃ" },
  { year: "2024", title: "អូនខ្លាច" },
  { year: "2022", title: "កម្សាន្តខ្លីៗ" },
  { year: "2022", title: "រឿងពិត" },
  { year: "2022", title: "តាមចិត្ត MoMo" }
];
const playlistColumns = [
  [musicCards[0], musicCards[2], musicCards[4], musicCards[6]],
  [musicCards[1], musicCards[3], musicCards[5], musicCards[7]]
];

function SectionHeader({ title, action = "មើលបន្ថែម", href = "#" }) {
  return (
    <header className="home-section__flex-header">
      <h2 className="section-title">{title}</h2>
      <span className="latest-news-divider" aria-hidden="true" />
      <a className="nav-link report-news-all" href={href} style={{ fontWeight: "bold" }}>{action}</a>
    </header>
  );
}

function ToneCard({ title, tone, meta, image, date }) {
  return (
    <article className={`tone-card tone-${tone}`}>
      <StoryImage className="tone-photo" src={image} alt={title} />
      <div className="tone-copy">
        <h3>{title}</h3>
        <p>{meta}</p>
        {date ? <span className="tone-date">• {date}</span> : null}
      </div>
    </article>
  );
}

function PromoCard({ image, title, body, fallbackImage = "/image/promo-feature.svg" }) {
  return (
    <aside className="promo-card promo-card-image">
      <StoryImage className="promo-card-media" src={image} fallbackSrc={fallbackImage} alt={title} />
      <div className="promo-card-copy">
        <h3>{title}</h3>
        <p>{body}</p>
      </div>
    </aside>
  );
}

function ImagePanel({ image, title, body, href, fallbackImage = "/image/promo-feature.svg" }) {
  const media = <StoryImage className="side-ad-media" src={image} fallbackSrc={fallbackImage} alt={title} />;

  return (
    <aside className="side-ad side-ad-image tall">
      {href ? (
        <a href={href} target="_blank" rel="noopener noreferrer" className="side-ad-link">
          {media}
        </a>
      ) : (
        media
      )}
      {(title || body) ? (
        <div className="side-ad-copy">
          {title ? <h3>{title}</h3> : null}
          {body ? <p>{body}</p> : null}
        </div>
      ) : null}
    </aside>
  );
}

export default async function HomePage() {
  const [latestNewsGroups, reportArticles, lifestyleArticles] = await Promise.all([
    getLatestNewsTabGroups(5),
    getDatedSectionArticles(971, 4, 1),
    getSectionArticles(958, 6, 1)
  ]);

  const [tvShowEpisodes, obsokEpisodes, movies] = await Promise.all([
    getTvShowEpisodes(ONE_MINUTE_FOR_HEALTH_TV_SHOW_ID),
    getTvShowEpisodes(OBSOK_TV_SHOW_ID),
    getMovies(12)
  ]);
  const exerciseCards = (tvShowEpisodes.length ? tvShowEpisodes : exerciseCardsFallback).slice(0, 10);
  const diyCards = (obsokEpisodes.length ? obsokEpisodes : diyCardsFallback).slice(0, 12);

  // TopRanking has no popularity endpoint — it reuses the same date-desc movie
  // list as FeaturedShows until a real ranking API surfaces.
  const movieCards = movies.length ? movies : musicCards;
  const rankingItems = movies.length ? movies.slice(0, 9) : ranking;
  const playlistMovies = movies.length ? movies.slice(0, 8) : null;
  const playlistColumnsData = playlistMovies
    ? [
        playlistMovies.filter((_, index) => index % 2 === 0),
        playlistMovies.filter((_, index) => index % 2 === 1)
      ]
    : playlistColumns;

  return (
    <main className="page-shell">
      <SiteHeader />

      <HomeHeroSlider slides={heroSlides} />

      <div className="container">
        <LatestNewsTabs groups={latestNewsGroups} />
      </div>

      <HomeSections reportArticles={reportArticles} lifestyleArticles={lifestyleArticles} />

      <PromoLandscapeSlider slides={vanayeatraTopBannerSlides} className="program-feature-banner" />

      <VanayeatraSection />

      <div className="container">
        <HealthBeautyShowcase
          ads={healthBeautyAds}
          episodes={exerciseCards}
          title="១នាទីដើម្បីសុខភាព និងសម្រស់"
          actionHref={HEALTH_CATEGORY_HREF}
          actionLabel="មើលទាំងអស់ ➧"
        />
      </div>

      <section className="obsok-feature-banner">
        <StoryImage
          className="obsok-feature-banner-image"
          src="https://s3.ams.com.kh/infotainment/2025/03/BG-H.jpg"
          fallbackSrc="/image/promo-feature.svg"
          sizes="100vw"
          alt="អផ្សុក"
        />
        <div className="obsok-feature-banner-overlay">
          <h2 className="obsok-feature-banner-title">អផ្សុក</h2>
          <p className="obsok-feature-banner-sub">កម្មវិធីកម្សាន្ត • ហាស្យ • សើចក្អាក</p>
          <a className="obsok-feature-banner-cta" href="/tv-show/obsok">មើលទាំងអស់ ➧</a>
        </div>
      </section>

      <div className="container">
        <section className="section-block no-top-pad">
          <div className="split-showcase">
            <div className="exercise-content">
              <SectionHeader title="អផ្សុក" action="មើលទាំងអស់ ➧" href="/tv-show/obsok" />
              <ObsokCarousel cards={diyCards} />
            </div>
            <PromoPortraitSlider slides={obsokSidePromoSlides} />
          </div>
        </section>
      </div>

      {false ? (
      <section className="program-feature-banner">
        <StoryImage
          className="program-feature-banner-image"
          src={bannerImages.milkPromo}
          fallbackSrc="/image/promo-feature.svg"
          alt="ជ្រើសរើសកម្មវិធីដែលលោកអ្នកចូលចិត្ត"
        />
        <div className="program-feature-banner-overlay">
          <h2 className="program-feature-banner-title">ជ្រើសរើសកម្មវិធី<br />ដែលលោកអ្នកចូលចិត្ត</h2>
          <p className="program-feature-banner-sub">ភាពយន្ត • តន្ត្រី • កម្មវិធីពិសេស • វប្បធម៌</p>
          <a className="program-feature-banner-cta" href="/tv-show">មើលទាំងអស់ ➧</a>
        </div>
      </section>
      ) : null}
      <PromoLandscapeSlider slides={featuredProgramPromoSlides} className="program-feature-banner" />

      <section className="music-section">
        <div className="container">
          <div className="music-showcase-header">
            <h3>ជ្រើសរើសកម្មវិធីដែលលោកអ្នកចូលចិត្ត</h3>
            <div className="music-showcase-rule" />
          </div>
          <MusicShowcaseCarousel cards={movieCards} />
          <div className="music-bottom">
            <div className="ranking-card">
              <h3>ភាពយន្តពេញនិយម</h3>
              {rankingItems.map((item, index) => (
                <div className="ranking-row" key={item.title}>
                  <span>{index + 1}</span>
                  <div className="ranking-copy">
                    <p className="ranking-year">{item.year}</p>
                    <p className="ranking-title">{item.title}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="playlist-card">
              <h3>កម្មវិធីពិសេសរបស់ AMS INFOTAINMENT</h3>
              <div className="playlist-columns">
                {playlistColumnsData.map((column, columnIndex) => (
                  <div className="playlist-column" key={`playlist-column-${columnIndex + 1}`}>
                    {column.map((card) => (
                      <div className="playlist-item" key={card.title}>
                        <StoryImage className={`playlist-thumb tone-${card.tone}`} src={card.image} alt={card.title} />
                        <div>
                          <p>{card.year}</p>
                          <h4>{card.title}</h4>
                        </div>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {false ? (
      <footer className="site-footer">
        <div className="container footer-top">
          <div className="footer-brand">
            <div className="apsara">APSARA</div>
            <p>MEDIA SERVICES</p>
          </div>
          <div className="socials">
            <a href="https://web.facebook.com/AMSinfotainment" className="social-link" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <img className="social-icon" src="https://s3.ams.com.kh/infotainment/2022/12/01_ICON_FACEBOOK.svg" alt="Facebook" />
            </a>
            <a href="https://www.youtube.com/@AMSinfotainment" className="social-link" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
              <img className="social-icon" src="https://s3.ams.com.kh/infotainment/2022/12/01_ICON_YOUTUBE.svg" alt="YouTube" />
            </a>
            <a href="https://www.instagram.com/amsinfotainment" className="social-link" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <img className="social-icon" src="https://s3.ams.com.kh/infotainment/2022/12/01_ICON_INSTAGRAM.svg" alt="Instagram" />
            </a>
            <a href="https://www.tiktok.com/@amsinfotainment" className="social-link" target="_blank" rel="noopener noreferrer" aria-label="TikTok">
              <img className="social-icon" src="https://s3.ams.com.kh/infotainment/2022/12/01_ICON_TIKTOK.svg" alt="TikTok" />
            </a>
            <a href="https://t.me/AMSinfotainment" className="social-link" target="_blank" rel="noopener noreferrer" aria-label="Telegram">
              <img className="social-icon" src="https://s3.ams.com.kh/infotainment/2022/12/01_ICON_TELEGRAM.svg" alt="Telegram" />
            </a>
          </div>
        </div>
        <div className="container footer-links">
          <FooterColumn title="AMS INFOTAINMENT" items={["កម្សាន្ត", "ព័ត៌មានថ្មី", "ភាគថ្មីៗ", "វីដេអូពិសេស"]} />
          <FooterColumn title="AMS GROUP" items={["AMS Education", "AMS Economy", "AMS Infotainment", "AMS Sport"]} />
          <FooterColumn title="តំណភ្ជាប់" items={["គោលការណ៍ឯកជនភាព", "សំណួរញឹកញាប់", "ទំនាក់ទំនង"]} />
          <div className="footer-column subscribe">
            <h4>ទទួលព័ត៌មានថ្មីពី AMS</h4>
            <p>សូមដាក់អ៊ីមែលរបស់អ្នកដើម្បីទទួលបានព័ត៌មានថ្មីៗ។</p>
            <a href="#" className="footer-button">
              ចុះឈ្មោះទទួលព័ត៌មាន
            </a>
          </div>
        </div>
        <div className="container footer-bottom">
          <p>2026 • Homepage mockup built with Next.js</p>
          <div className="footer-bottom-links">
            <a href="#">លក្ខខណ្ឌប្រើប្រាស់</a>
            <a href="#">គោលការណ៍</a>
            <a href="#">Cookies</a>
          </div>
        </div>
      </footer>
      ) : (
        <SiteFooter />
      )}
    </main>
  );
}
