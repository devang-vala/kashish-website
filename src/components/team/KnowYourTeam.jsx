"use client";

import Image from "next/image";
// no hooks needed in this simplified card
import { Lato } from "next/font/google";
import localFont from "next/font/local";

const lato = Lato({ subsets: ["latin"], weight: ["400", "700", "900"] });
const headingFont = localFont({ src: "../../app/fonts/Boldonse-Regular.ttf" });

// MixedFontText: matches Footer's implementation to avoid watermark/number issues
const MixedFontText = ({ text, className = "", style = {} }) => {
    if (!text) return null;
    const segments = [];
    let currentSegment = {
        text: "",
        isLetters: /[a-zA-Z]/.test(text[0] || ""),
    };
    for (let i = 0; i < text.length; i++) {
        const char = text[i];
        const isLetter = /[a-zA-Z]/.test(char);
        if (isLetter === currentSegment.isLetters) {
            currentSegment.text += char;
        } else {
            segments.push(currentSegment);
            currentSegment = { text: char, isLetters: isLetter };
        }
    }
    segments.push(currentSegment);
    return (
        <span className={className} style={style}>
            {segments.map((segment, idx) => (
                <span
                    key={idx}
                    style={{
                        fontFamily: segment.isLetters
                            ? "var(--font-myfont), monospace"
                            : '"Inter", system-ui, sans-serif',
                    }}
                >
                    {segment.text}
                </span>
            ))}
        </span>
    );
};

// Grouped sections with 3 cards each
const groups = [
    {
        title: "Student General secretary",
        members: [
            {
                id: 1,
                name: "Ridhayu Gosai",
                img: "https://res.cloudinary.com/dsh447lvk/image/upload/v1760966046/Ridhayu2_tdd7to.jpg",
                short: "U22EE008",
            },
           
        ],
    },
    {
        title: "Advisor",
        members: [
            {
                id: 2,
                name: "Neem Sheth",
                img: "https://res.cloudinary.com/dkblandw2/image/upload/v1760926001/Neem_Sheth_sfdapc.jpg",
                short: "U22CS059",
            },
        ],
    },
    {
        title: "Convener",
        members: [
            {
                id: 3,
                name: "Archit Savaliya",
                img: "https://res.cloudinary.com/dsh447lvk/image/upload/v1761038473/cr1_apu4af.jpg",
                short: "U23AI038",
            }, 
        ],
    },
    {
        title: "Developers",
        members: [
            {
                id: 4,
                name: "Jeet Tandel",
                img: "https://res.cloudinary.com/dkblandw2/image/upload/v1760925989/Jeet_Tandel_abkrq9.jpg",
                short: "U23AI045",
            },
            {
                id: 5,
                name: "Devang Vala",
                //https://res.cloudinary.com/dkblandw2/image/upload/v1760925986/Devang_Vala_zxw7ss.png
                img: "https://res.cloudinary.com/djzfppr3j/image/upload/v1761057874/20230707_121807_-_Copy_bv5bgs.jpg",    
                short: "U23AI044",
            },
            {
                id: 6,
                name: "Vasu Sadariya",
                img: "https://res.cloudinary.com/dsh447lvk/image/upload/v1761036998/vasu1_mzqkec.jpg",
                short: "U23EC041",
            }, 
            {
                id: 7,
                name: "Nirmeet Parmar",
                img: "https://res.cloudinary.com/dkblandw2/image/upload/v1760926005/Nirmeet_parmar_glgh5n.jpg",
                short: "U23CS047",
            },
        ],
    },
    {
        title: "Junior Developers",
        members: [
            {
                id: 8,
                name: "Aayush Prasad",
                img: "https://res.cloudinary.com/db2f1elyx/image/upload/v1761061899/Aayush-droid-linkedin_pctt2b.jpg",
                short: "U24AI091",
            },
            {
                id: 9,
                name: "Naina Jain",
                img: "https://res.cloudinary.com/dc5xmjo3e/image/upload/v1761050074/WhatsApp_Image_2025-10-21_at_18.01.44_b1frfh.jpg",    
                short: "U24AI021",
            },
            {
                id: 10,
                name: "Nidhi Arora",
                img: "https://res.cloudinary.com/dkblandw2/image/upload/v1761061681/IMG-20240708-WA0013_2_yavhwv.jpg",
                short: "U24CS073",
            }, 
            {
                id: 11,
                name: "Samanvitha Bolisetty",
                img: "https://res.cloudinary.com/dc5xmjo3e/image/upload/v1761062538/WhatsApp_Image_2025-10-21_at_21.29.28_rqvwbl.jpg",
                short: "U24AI024",
            },

            {
                id: 12,
                name: "Shreya Ashar",
                img: "https://res.cloudinary.com/dqz1ffhyo/image/upload/v1761063022/WhatsApp_Image_2025-10-21_at_21.39.26_wsoq8n.jpg",
                short: "U24AI003",
            },

            {
                id: 13,
                name: "Manthan Dhangar",
                img: "https://res.cloudinary.com/dgjlnl7sh/image/upload/v1761068009/profile_manthan_mvly4n.jpg",
                short: "I24AI022",
            },

            {
                id: 14,
                name: "Nisarg Vaghela",
                img: "https://res.cloudinary.com/dic4befjx/image/upload/v1761061376/Profile_picture_wslnwv.jpg",
                short: "U24AI075",
            },
            {
                id: 16,
                name: "Vaishali Dak",
                img: "https://res.cloudinary.com/dcws4ghvb/image/upload/v1761063954/IMG_20250716_130340_ytshg3.jpg",
                short: "U24CS061",
            },

        ],
    },

    {
        title: "Designers",
        members: [
            {
                id: 15,
                name: "Pal Thakkar",
                img: "https://res.cloudinary.com/dkblandw2/image/upload/v1761063634/IMG-20251021-WA0132_gxams2.jpg",
                short: "U24CS072",
            }, 
        ],
    },
];

function SectionHeading({ text }) {
    return (
        <div className="w-full flex items-center justify-center gap-3 mb-8 select-none">
            <span className="w-2 h-2 rotate-45 bg-[#1e3a8a] white-bg" />
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-wide uppercase text-white relative">
                <MixedFontText text={text} className="px-2 white-text" />
                <span className="block h-1 bg-white mt-1 rounded-full"></span>
            </h3>
            <span className="w-2 h-2 rotate-45 bg-[#1e3a8a] white-bg" />
        </div>
    );
}

function TeamCard({ name, img, short, extra, isJunior }) {
    return (
        <div className={`w-full ${isJunior ? 'sm:w-auto' : 'sm:w-72'} rounded-xl overflow-hidden border border-fuchsia-500/20 bg-gradient-to-br from-[#1b0f2a] via-[#120c20] to-[#0a0a14] shadow-[0_10px_30px_rgba(255,105,180,0.15)] hover:shadow-[0_20px_50px_rgba(255,105,180,0.25)] transition-all duration-300 hover:-translate-y-1 group`}>
            {/* Top image section with dark gradient background */}
            <div className={`relative ${isJunior ? 'h-56' : 'h-72'} w-full bg-gradient-to-br from-[#24123e] via-[#1a1230] to-[#0b0a14] overflow-hidden`}>
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className={`relative ${isJunior ? 'w-48 h-48 sm:w-48 sm:h-48' : 'w-60 h-60 sm:w-60 sm:h-60'} rounded-full overflow-hidden ring-4 ring-white/90 shadow-[0_0_25px_rgba(0,231,255,0.35),0_0_35px_rgba(255,105,180,0.25)] group-hover:scale-[1.03] transition-transform duration-300`}>
                        <Image
                            src={img}
                            alt={name}
                            fill
                            sizes="(max-width: 640px) 240px, 240px"
                            className="object-cover"
                        />
                    </div>
                </div>
                {/* Subtle top glow */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />
            </div>

            {/* Info section */}
            <div className={`${isJunior ? 'p-3' : 'p-5'} text-center`}>
                <h3 className={`${isJunior ? 'text-lg sm:text-xl' : 'text-xl sm:text-2xl'} font-extrabold mb-1 uppercase text-white`}>
                    <MixedFontText text={name} />
                </h3>
                <div className={`${isJunior ? 'text-sm sm:text-base' : 'text-base sm:text-lg'} font-semibold text-slate-200 mb-2`}>
                    <MixedFontText text={short} />
                </div>
                {extra && (
                    <div className="text-xs text-slate-300/90 mb-2 leading-snug">
                        <MixedFontText text={extra} />
                    </div>
                )}
                <div className="mt-4 w-16 h-1 mx-auto bg-gradient-to-r from-[#00e7ff] to-[#ff6bd6] rounded-full group-hover:w-24 transition-all duration-300" />
            </div>
        </div>
    );
}

export default function KnowYourTeam() {
    return (
        <section className="w-full text-white pt-24 md:pt-32 pb-16 md:pb-20 relative z-0 isolate mt-0 overflow-hidden min-h-[100svh] md:min-h-screen">
            <div className="absolute inset-0 -z-10">
                <Image
                    src="https://res.cloudinary.com/dsh447lvk/image/upload/v1760971018/home-landing_u2o1qt.jpg"
                    alt="Background"
                    fill
                    sizes="100vw"
                    className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-[rgba(81,51,117,0.6)] via-[rgba(10,10,20,0.7)] to-[rgba(10,10,10,0.95)]" />
            </div>
            <div className="max-w-6xl mx-auto px-6 md:px-10">
                <div className="mb-10">
                    <div className="relative inline-block">
                        <div className="absolute -inset-x-10 -inset-y-2 -z-10 pointer-events-none">
                            <div className="w-full h-full bg-[radial-gradient(circle_at_center,rgba(255,105,180,0.35),transparent_60%)] blur-2xl" />
                        </div>
                        <h2
                            className={`kyt-title ${headingFont.className} text-5xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight uppercase leading-normal`}
                        >
                            <MixedFontText text="Know The Team Behind Kashish" />
                        </h2>
                    </div>
                    <p
                        className={`${lato.className} mt-4 text-violet-100/90 max-w-3xl text-lg sm:text-xl md:text-2xl lg:text-3xl`}
                    >
                        <MixedFontText text="The faces behind the vibe." />
                    </p>
                </div>
                {groups.map((group) => (
                    <div key={group.title} className="mb-16">
                        <SectionHeading text={group.title} />
                        <div
                            className={`${
                                group.title === "Junior Developers"
                                    ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5"
                                    : group.title === "Developers"
                                    ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:[&>*:nth-child(4)]:col-start-2"
                                    : group.members.length < 3
                                    ? "flex flex-wrap justify-center gap-8"
                                    : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
                            }`}
                        >
                            {group.members.map((m) => (
                                <TeamCard
                                    key={m.id}
                                    name={m.name}
                                    img={m.img}
                                    short={m.short}
                                    extra={m.extra}
                                    isJunior={group.title === "Junior Developers"}
                                />
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}