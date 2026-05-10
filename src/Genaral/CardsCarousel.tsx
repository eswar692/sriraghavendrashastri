"use client";
import Autoplay from "embla-carousel-autoplay";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, Phone, MessageCircle } from "lucide-react";
import { useCallback } from "react";

/* ─── data ─── */
const cards = [
  {
    title: "Get Your Love Back",
    desc: "Reunite with your lost love and restore happiness. Powerful astrology solutions to heal misunderstandings, remove negative influences, and rebuild lost trust with divine remedies and expert guidance.",
    img: "https://i.pinimg.com/736x/9e/62/89/9e6289902fb93c22b7245c4a72ab355d.jpg",
  },
  {
    title: "Psychic Reading",
    desc: "Seek clarity about your future with accurate psychic readings that reveal insights into love, marriage, career, health, and finances. Overcome hidden obstacles and prepare for success.",
    img: "https://i.pinimg.com/736x/d1/7b/6e/d17b6e6bbe4cb76812aea53029b0182d.jpg",
  },
  {
    title: "Solve Business Problem",
    desc: "Remove negativity blocking your business growth. Effective astrology remedies to attract more customers, overcome financial hurdles, and ensure your business flourishes with steady prosperity.",
    img: "https://i.pinimg.com/736x/84/dd/e6/84dde6e4a1641f19a2f53577ec4b9f4c.jpg",
  },
];

/* ─── spin keyframes injected once ─── */
const spinStyle = `
  @keyframes cc-spin { to { transform: rotate(360deg); } }
  @keyframes cc-spin-rev { to { transform: rotate(-360deg); } }
  @keyframes cc-fade-up { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:translateY(0); } }
`;

/* ─── Main component ─── */
const CardCarousel = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "start" },
    [Autoplay({ delay: 3500, stopOnInteraction: false })],
  );

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <div
      style={{
        background:
          "linear-gradient(160deg,#12051f 0%,#1a0a2e 60%,#12051f 100%)",
        borderRadius: 20,
        border: "1.5px solid rgba(255,200,60,0.25)",
        padding: "40px 24px 32px",
        position: "relative",
        overflow: "hidden",
        width: "100%",
      }}
    >
      <style>{spinStyle}</style>

      {/* Star texture */}
      <StarBg />

      {/* Section heading */}
      <div style={{ textAlign: "center", marginBottom: 28 }}>
        <h2
          style={{
            fontFamily: "'Cinzel', serif",
            fontSize: "clamp(16px,3vw,22px)",
            color: "#f5c518",
            letterSpacing: 1,
            margin: "0 0 6px",
          }}
        >
          Our Astrology Services
        </h2>
        <p
          style={{
            fontFamily: "'Nunito', sans-serif",
            fontSize: 12,
            color: "rgba(255,220,120,0.5)",
            letterSpacing: "0.5px",
            margin: 0,
          }}
        >
          Divine guidance for every life challenge
        </p>
      </div>

      <OrnamentDivider />

      {/* Embla Carousel */}
      <div ref={emblaRef} style={{ overflow: "hidden" }}>
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            paddingTop: 52,
            paddingBottom: 8,
          }}
        >
          {cards.map((card, i) => (
            <div
              key={i}
              style={{
                flex: "0 0 100%",
                padding: "0 8px",
              }}
              className="sm:flex-[0_0_50%] md:flex-[0_0_33.33%]"
            >
              <ServiceCard card={card} delay={i * 0.1} />
            </div>
          ))}
        </div>
      </div>

      {/* Nav buttons */}
      <NavBtn direction="left" onClick={scrollPrev} />
      <NavBtn direction="right" onClick={scrollNext} />
    </div>
  );
};

export default CardCarousel;

/* ─── Service Card ─── */
const ServiceCard = ({
  card,
  delay,
}: {
  card: (typeof cards)[0];
  delay: number;
}) => (
  <div
    style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      position: "relative",
      paddingTop: 52,
      animation: `cc-fade-up 0.5s ease ${delay}s both`,
    }}
  >
    {/* Floating avatar with chakra */}
    <div
      style={{
        position: "absolute",
        top: -8,
        width: 96,
        height: 96,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 10,
      }}
    >
      {/* Rotating outer ring */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: "50%",
          border: "1px dashed rgba(255,200,60,0.4)",
          animation: "cc-spin 10s linear infinite",
        }}
      />
      {/* Rotating glow disc */}
      <div
        style={{
          position: "absolute",
          inset: 6,
          borderRadius: "50%",
          background:
            "conic-gradient(rgba(245,197,24,0.15),rgba(139,92,246,0.1),rgba(245,197,24,0.15))",
          animation: "cc-spin-rev 7s linear infinite",
        }}
      />
      {/* Photo */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          width: 72,
          height: 72,
          borderRadius: "50%",
          border: "2.5px solid rgba(255,200,60,0.55)",
          overflow: "hidden",
          boxShadow: "0 0 18px rgba(245,197,24,0.2)",
        }}
      >
        <img
          src={card.img}
          alt={card.title}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </div>
    </div>

    {/* Card body */}
    <div
      style={{
        background: "linear-gradient(160deg,#1e0a38 0%,#2a1050 100%)",
        border: "1px solid rgba(255,200,60,0.2)",
        borderRadius: 18,
        padding: "52px 18px 20px",
        width: "100%",
        maxWidth: 300,
        margin: "0 auto",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        minHeight: 320,
      }}
    >
      <h3
        style={{
          fontFamily: "'Cinzel', serif",
          fontSize: 14,
          color: "#f5c518",
          letterSpacing: "0.6px",
          margin: "0 0 10px",
        }}
      >
        {card.title}
      </h3>

      <p
        style={{
          fontFamily: "'Nunito', sans-serif",
          fontSize: 12,
          color: "rgba(255,220,120,0.65)",
          lineHeight: 1.7,
          margin: "0 0 20px",
          flex: 1,
        }}
      >
        {card.desc}
      </p>

      {/* CTA buttons */}
      <div
        style={{
          display: "flex",
          gap: 8,
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        <a href="tel:918073940819" style={{ textDecoration: "none" }}>
          <button
            style={{
              background: "#f5c518",
              color: "#12051f",
              fontFamily: "'Nunito', sans-serif",
              fontWeight: 700,
              fontSize: 12,
              padding: "7px 16px",
              borderRadius: 999,
              border: "none",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 5,
            }}
          >
            <Phone size={14} /> Call
          </button>
        </a>
        <a
          href="https://wa.me/918073940819"
          target="_blank"
          rel="noreferrer"
          style={{ textDecoration: "none" }}
        >
          <button
            style={{
              background: "#25d366",
              color: "#fff",
              fontFamily: "'Nunito', sans-serif",
              fontWeight: 700,
              fontSize: 12,
              padding: "7px 16px",
              borderRadius: 999,
              border: "none",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 5,
            }}
          >
            <MessageCircle size={14} /> WhatsApp
          </button>
        </a>
      </div>
    </div>
  </div>
);

/* ─── Nav Button ─── */
const NavBtn = ({
  direction,
  onClick,
}: {
  direction: "left" | "right";
  onClick: () => void;
}) => (
  <button
    onClick={onClick}
    aria-label={direction === "left" ? "Previous slide" : "Next slide"}
    style={{
      position: "absolute",
      top: "50%",
      [direction]: 12,
      transform: "translateY(-50%)",
      width: 40,
      height: 40,
      borderRadius: "50%",
      background: "rgba(18,5,31,0.85)",
      border: "1.5px solid rgba(255,200,60,0.4)",
      color: "#f5c518",
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      zIndex: 20,
    }}
  >
    {direction === "left" ? (
      <ChevronLeft className="w-5 h-5" strokeWidth={2.5} />
    ) : (
      <ChevronRight className="w-5 h-5" strokeWidth={2.5} />
    )}
  </button>
);

/* ─── Ornament divider ─── */
const OrnamentDivider = () => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      gap: 10,
      marginBottom: 28,
      padding: "0 12px",
    }}
  >
    <div
      style={{
        flex: 1,
        height: 1,
        background:
          "linear-gradient(90deg,transparent,rgba(255,200,60,0.3),transparent)",
      }}
    />
    <div
      style={{
        width: 7,
        height: 7,
        background: "#f5c518",
        transform: "rotate(45deg)",
        flexShrink: 0,
        boxShadow: "0 0 5px rgba(245,197,24,0.5)",
      }}
    />
    <div
      style={{
        flex: 1,
        height: 1,
        background:
          "linear-gradient(90deg,transparent,rgba(255,200,60,0.3),transparent)",
      }}
    />
  </div>
);

/* ─── Star background ─── */
const StarBg = () => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      pointerEvents: "none",
      backgroundImage: [
        "radial-gradient(1px 1px at 8% 12%, rgba(255,220,100,0.5) 0%, transparent 100%)",
        "radial-gradient(1.5px 1.5px at 60% 6%, rgba(255,240,180,0.4) 0%, transparent 100%)",
        "radial-gradient(1px 1px at 90% 25%, rgba(255,220,100,0.35) 0%, transparent 100%)",
        "radial-gradient(1px 1px at 30% 80%, rgba(255,240,180,0.3) 0%, transparent 100%)",
        "radial-gradient(1px 1px at 75% 88%, rgba(255,220,100,0.35) 0%, transparent 100%)",
        "radial-gradient(1px 1px at 18% 55%, rgba(255,240,180,0.3) 0%, transparent 100%)",
      ].join(","),
    }}
  />
);
