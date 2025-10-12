import Image from "next/image";
import React from "react";

export default function NeoCard({
  title = "Treasure Hunt",
  subtitle = "An Exciting Adventure",
  description = "Join us for a thrilling treasure hunt that will test your wits and teamwork. Explore hidden clues, solve puzzles, and discover the ultimate prize in this unforgettable event.",
  imgSrc = "/TreasureHunt.png",
  buttonText = "Explore More",
  href = "#",
}) {
  return (
    <div className="flex items-center justify-center min-h-screen bg-[#f5f5f7]">
      <a
        href={href}
        className="neo-card block max-w-sm sm:max-w-md text-center"
      >
        <div className="card-inner relative overflow-hidden rounded-2xl bg-white p-6">
          {/* Title + Subtitle */}
          <div className="mb-4">
            <h3 className="title text-2xl font-extrabold tracking-tight mb-1">
              {title}
            </h3>
            <p className="subtitle text-base font-semibold opacity-90 uppercase">
              {subtitle}
            </p>
          </div>

          {/* Image Section */}
          <div className="media mb-5 rounded-xl overflow-hidden relative aspect-[4/3] image-shadow mx-auto">
            <div className="image-container relative w-full h-full transition-transform duration-300 ease-out hover:scale-110">
              <Image
                src={imgSrc}
                alt={title}
                fill
                sizes="(max-width: 768px) 100vw, 400px"
                className="object-cover object-center"
              />
            </div>
          </div>

          {/* Description + Button */}
          <div className="content flex flex-col items-center">
            <p className="desc text-sm leading-snug mb-5 max-w-xs mx-auto">
              {description}
            </p>

            <button className="neo-btn text-sm font-bold px-6 py-2 rounded-lg transition-transform duration-200">
              {buttonText}
            </button>
          </div>

          {/* Decorative Corner */}
          <div className="corner-mark absolute -right-6 -top-6 w-16 h-16 rotate-12 pointer-events-none"></div>
        </div>

        <style jsx>{`
          /* --- Card Container --- */
          .card-inner {
            border: 3px solid #000;
            box-shadow: 6px 6px 0px #000;
            transition: transform 250ms cubic-bezier(0.2, 0.9, 0.2, 1),
              box-shadow 250ms;
            background: #fff;
          }

          .card-inner:hover {
            transform: translateY(-10px);
            box-shadow: 10px 10px 0px #000;
          }

          /* --- Image --- */
          .image-shadow {
            box-shadow: 5px 5px 0px #000;
            border: 3px solid #000;
            border-radius: 14px;
            background-color: #fff;
            overflow: hidden;
          }

          /* --- Text Styling --- */
          .title {
            color: #0f172a;
          }

          .subtitle {
            color: #334155;
            letter-spacing: 0.05em;
          }

          .desc {
            color: #334155;
            line-height: 1.6;
          }

          /* --- Button with Gradient --- */
          .neo-btn {
            background: linear-gradient(
              to right,
              #ffdAB9,
              #ffc68f,
              #ffb88c
            );
            color: #0f172a;
            border: 3px solid #000;
            box-shadow: 4px 4px 0 #000;
          }

          .neo-btn:hover {
            transform: translateY(-3px);
            box-shadow: 6px 6px 0 #000;
            filter: brightness(1.05);
          }

          /* --- Corner Decoration --- */
          .corner-mark::before {
            content: "";
            display: block;
            width: 100%;
            height: 100%;
            background: #ffd54f;
            border: 3px solid #000;
            transform: rotate(8deg);
            box-shadow: 5px 5px 0 #000;
          }

          @media (min-width: 640px) {
            .card-inner {
              padding: 1.5rem;
            }
          }
        `}</style>
      </a>
    </div>
  );
}
