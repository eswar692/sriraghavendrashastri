import { MenuIcon, X } from "lucide-react";
import { useState } from "react";
import Marquee from "react-fast-marquee";
import { Link, useLocation } from "react-router-dom";

const Header = () => {
  return (
    <header
      className="w-full shadow-2xl"
      style={{
        background:
          "linear-gradient(135deg, #1a0a2e 0%, #2d1155 40%, #1a0a2e 100%)",
        borderBottom: "1px solid rgba(255,200,60,0.2)",
      }}
    >
      <TopStrip />
      <MainBody />
      <ZodiacStrip />
      <OrnamentDivider />
      <TextMarquee />
    </header>
  );
};

export default Header;

/* ── Top Strip ── */
const TopStrip = () => (
  <div
    style={{
      background: "rgba(255,200,60,0.08)",
      borderBottom: "1px solid rgba(255,200,60,0.18)",
    }}
    className="px-6 py-2 flex items-center justify-between"
  >
    <span
      style={{
        fontFamily: "'Nunito', sans-serif",
        color: "rgba(255,220,120,0.85)",
        fontSize: "12px",
        letterSpacing: "0.5px",
      }}
    >
      ✦ Any Problem? Connect with us
    </span>
    <a
      href="tel:+918073940819"
      style={{
        background: "linear-gradient(135deg, #f5c518, #e8a900)",
        color: "#1a0a2e",
        fontFamily: "'Nunito', sans-serif",
        fontWeight: 700,
        fontSize: "12px",
        padding: "6px 18px",
        borderRadius: "999px",
        letterSpacing: "0.5px",
        boxShadow: "0 2px 12px rgba(245,197,24,0.35)",
        textTransform: "uppercase",
        textDecoration: "none",
        transition: "transform 0.2s",
      }}
      className="hover:scale-105 inline-block"
    >
      ☎ Talk To Astrologer
    </a>
  </div>
);

/* ── Main Body ── */
const MainBody = () => (
  <div className="px-6 py-5 flex items-center justify-between gap-6 relative">
    {/* Subtle stars bg via box-shadow trick */}
    <LogoArea />
    <Menu />
  </div>
);

const LogoArea = () => (
  <div className="flex items-center gap-5">
    {/* Logo circle */}
    <div
      style={{
        width: 72,
        height: 72,
        borderRadius: "50%",
        background: "linear-gradient(145deg, #f5c518, #b8860b)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        boxShadow:
          "0 0 24px rgba(245,197,24,0.3), 0 0 6px rgba(245,197,24,0.5)",
        border: "2px solid rgba(255,220,80,0.5)",
        fontSize: 30,
      }}
    >
      🔯
    </div>

    <div className="flex flex-col gap-0.5">
      <h1
        style={{
          fontFamily: "'Cinzel', serif",
          fontSize: "clamp(16px,3vw,22px)",
          fontWeight: 700,
          color: "#f5c518",
          letterSpacing: "0.5px",
          lineHeight: 1.2,
          margin: 0,
        }}
      >
        Sri Raghavendra Shastri
      </h1>
      <p
        style={{
          fontFamily: "'Crimson Pro', serif",
          fontStyle: "italic",
          fontSize: 13,
          color: "rgba(255,220,120,0.7)",
          letterSpacing: "1px",
          margin: 0,
        }}
      >
        ~ Est. Since 1950 ~
      </p>
      <p
        style={{
          fontFamily: "'Nunito', sans-serif",
          fontSize: 11,
          color: "rgba(255,220,120,0.5)",
          letterSpacing: "0.4px",
          margin: 0,
          marginTop: 2,
        }}
      >
        Accurate &amp; Personalized Guidance for Life
      </p>
    </div>
  </div>
);

/* ── Navigation ── */
const navItems = ["Home", "About", "Services", "Contact"];

const Menu = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <div>
      {/* Desktop */}
      <ul
        className="hidden lg:flex gap-1 items-center"
        style={{ listStyle: "none", margin: 0, padding: 0 }}
      >
        {navItems.map((item) => {
          const to = item === "Home" ? "/" : `/${item.toLowerCase()}`;
          const active = location.pathname === to;
          return (
            <li key={item}>
              <Link
                to={to}
                style={{
                  fontFamily: "'Cinzel', serif",
                  fontSize: 12,
                  letterSpacing: "0.5px",
                  padding: "7px 14px",
                  borderRadius: 6,
                  color: active ? "#f5c518" : "rgba(255,220,120,0.75)",
                  background: active ? "rgba(255,200,60,0.12)" : "transparent",
                  border: active
                    ? "1px solid rgba(255,200,60,0.25)"
                    : "1px solid transparent",
                  textDecoration: "none",
                  transition: "color 0.2s, background 0.2s",
                  display: "block",
                }}
              >
                {item}
              </Link>
            </li>
          );
        })}
      </ul>

      {/* Mobile button */}
      <button
        className="lg:hidden p-2 rounded"
        style={{
          background: "linear-gradient(135deg, #f5c518, #e8a900)",
          border: "none",
        }}
        onClick={() => setOpen(true)}
      >
        <MenuIcon
          className="w-5 h-5"
          style={{ color: "#1a0a2e" }}
          strokeWidth={2.5}
        />
      </button>

      {open && <MobileMenu setOpen={setOpen} />}
    </div>
  );
};

const MobileMenu = ({ setOpen }: { setOpen: (v: boolean) => void }) => {
  const location = useLocation();
  return (
    <div
      className="fixed inset-0 z-50 flex flex-col justify-between p-8"
      style={{
        background: "linear-gradient(135deg, #1a0a2e 0%, #2d1155 100%)",
      }}
    >
      <div>
        <div className="flex justify-between items-center mb-8">
          <h1
            style={{
              fontFamily: "'Cinzel', serif",
              fontSize: 18,
              fontWeight: 700,
              color: "#f5c518",
              margin: 0,
            }}
          >
            Sri Raghavendra Shastri
          </h1>
          <button
            onClick={() => setOpen(false)}
            style={{
              background: "linear-gradient(135deg, #f5c518, #e8a900)",
              border: "none",
              borderRadius: "50%",
              padding: 8,
              cursor: "pointer",
            }}
          >
            <X className="w-5 h-5" style={{ color: "#1a0a2e" }} />
          </button>
        </div>

        <ul
          style={{
            listStyle: "none",
            margin: 0,
            padding: 0,
            display: "flex",
            flexDirection: "column",
            gap: 4,
          }}
        >
          {navItems.map((item) => {
            const to = item === "Home" ? "/" : `/${item.toLowerCase()}`;
            const active = location.pathname === to;
            return (
              <li key={item}>
                <Link
                  to={to}
                  onClick={() => setOpen(false)}
                  style={{
                    fontFamily: "'Cinzel', serif",
                    fontSize: 16,
                    color: active ? "#f5c518" : "rgba(255,220,120,0.75)",
                    textDecoration: "none",
                    padding: "10px 14px",
                    borderRadius: 8,
                    background: active
                      ? "rgba(255,200,60,0.12)"
                      : "transparent",
                    display: "block",
                    borderLeft: active
                      ? "3px solid #f5c518"
                      : "3px solid transparent",
                  }}
                >
                  {item}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      <p
        style={{
          fontFamily: "'Nunito', sans-serif",
          color: "rgba(255,220,120,0.55)",
          fontSize: 12,
          lineHeight: 1.6,
        }}
      >
        <strong style={{ color: "rgba(255,200,60,0.8)" }}>
          Chamundeswari Astrology Center
        </strong>{" "}
        — Trusted guidance since 1950. Horoscope readings, match-making, career
        predictions &amp; spiritual remedies.
      </p>
    </div>
  );
};

/* ── Zodiac Strip ── */
const zodiacs = [
  { sym: "♈", name: "Aries" },
  { sym: "♉", name: "Taurus" },
  { sym: "♊", name: "Gemini" },
  { sym: "♋", name: "Cancer" },
  { sym: "♌", name: "Leo" },
  { sym: "♍", name: "Virgo" },
  { sym: "♎", name: "Libra" },
  { sym: "♏", name: "Scorpio" },
  { sym: "♐", name: "Sagittarius" },
  { sym: "♑", name: "Capricorn" },
  { sym: "♒", name: "Aquarius" },
  { sym: "♓", name: "Pisces" },
];

const ZodiacStrip = () => (
  <div
    className="px-4 flex justify-around items-center py-2 overflow-x-auto"
    style={{ borderBottom: "1px solid rgba(255,200,60,0.12)" }}
  >
    {zodiacs.map(({ sym, name }) => (
      <div
        key={name}
        className="flex flex-col items-center gap-0.5 cursor-pointer hover:opacity-100 transition-all hover:-translate-y-0.5"
        style={{ opacity: 0.5, flexShrink: 0, padding: "0 4px" }}
      >
        <span style={{ fontSize: 16, color: "#f5c518" }}>{sym}</span>
        <span
          style={{
            fontFamily: "'Nunito', sans-serif",
            fontSize: 8,
            color: "rgba(255,220,120,0.7)",
            textTransform: "uppercase",
            letterSpacing: "0.4px",
          }}
        >
          {name}
        </span>
      </div>
    ))}
  </div>
);

/* ── Ornament Divider ── */
const OrnamentDivider = () => (
  <div className="flex items-center gap-2 px-6 py-2">
    <div
      style={{
        flex: 1,
        height: 1,
        background:
          "linear-gradient(90deg, transparent, rgba(255,200,60,0.4), transparent)",
      }}
    />
    <div
      style={{
        width: 7,
        height: 7,
        background: "#f5c518",
        transform: "rotate(45deg)",
        boxShadow: "0 0 6px rgba(245,197,24,0.5)",
        flexShrink: 0,
      }}
    />
    <div
      style={{
        flex: 1,
        height: 1,
        background:
          "linear-gradient(90deg, transparent, rgba(255,200,60,0.4), transparent)",
      }}
    />
  </div>
);

/* ── Marquee ── */
const TextMarquee = () => (
  <div
    style={{
      background: "rgba(0,0,0,0.35)",
      borderTop: "1px solid rgba(255,200,60,0.15)",
    }}
  >
    <Marquee
      speed={50}
      style={{
        fontFamily: "'Nunito', sans-serif",
        color: "#f5c518",
        fontSize: "12px",
        fontWeight: 600,
        letterSpacing: "0.4px",
        padding: "8px 0",
      }}
    >
      ✦ Facing issues like Love Breakup, Love Problems, Marriage Disputes,
      Relationship Conflicts? ◆ Consult for Vashikaran solutions to attract your
      desired partner ◆ Get Your Love Back with trusted Astrologer guidance ◆
      Horoscope • Match-making • Career Predictions • Spiritual Remedies
      &nbsp;&nbsp;&nbsp;
    </Marquee>
  </div>
);
