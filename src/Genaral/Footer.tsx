import { motion } from "framer-motion";
import useInViewOnce from "./InView";

const gold = "#f5c518";
const goldFaint = "rgba(255,200,60,0.2)";
const textMuted = "rgba(255,220,120,0.65)";
const textDim = "rgba(255,220,120,0.5)";

const services = [
  "Love Expert",
  "Astrology Specialist",
  "Love Problem Expert",
  "Love Marriage Approval",
  "Quick Rishta Marriage",
];

const whyChoose = [
  "Relationship Problem",
  "Husband-Wife Dispute Specialist",
  "Happy Clients",
  "Online Astrologer",
  "Visa Problems",
];

export default function Footer() {
  const [ref, inView] = useInViewOnce(0.15);

  return (
    <footer
      style={{
        background:
          "linear-gradient(160deg,#12051f 0%,#1f0a3a 50%,#12051f 100%)",
        borderTop: "1px solid rgba(255,200,60,0.2)",
        position: "relative",
        overflow: "hidden",
        fontFamily: "'Nunito', sans-serif",
      }}
    >
      {/* Star dots */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          backgroundImage: [
            "radial-gradient(1px 1px at 10% 15%, rgba(255,220,100,0.5) 0%, transparent 100%)",
            "radial-gradient(1.5px 1.5px at 40% 30%, rgba(255,240,180,0.5) 0%, transparent 100%)",
            "radial-gradient(1px 1px at 80% 8%, rgba(255,220,100,0.4) 0%, transparent 100%)",
            "radial-gradient(1px 1px at 65% 55%, rgba(255,220,100,0.35) 0%, transparent 100%)",
            "radial-gradient(1px 1px at 25% 70%, rgba(255,240,180,0.4) 0%, transparent 100%)",
            "radial-gradient(1px 1px at 90% 40%, rgba(255,220,100,0.3) 0%, transparent 100%)",
          ].join(","),
        }}
      />

      {/* Top ornament */}
      <OrnamentRow />

      {/* Main grid */}
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: 28,
          padding: "28px 32px 12px",
          position: "relative",
          maxWidth: 1200,
          margin: "0 auto",
        }}
      >
        <AboutCol />
        <ContactCol />
        <ListCol title="Our Services" items={services} />
        <ListCol title="Why Choose Us?" items={whyChoose} />
      </motion.div>

      <OrnamentDivider />
      <CopyrightBar />
    </footer>
  );
}

/* ── Ornament top row ── */
const OrnamentRow = () => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      gap: 10,
      padding: "14px 32px 10px",
      borderBottom: `1px solid ${goldFaint}`,
    }}
  >
    <div
      style={{
        flex: 1,
        height: 1,
        background:
          "linear-gradient(90deg,transparent,rgba(255,200,60,0.35),transparent)",
      }}
    />
    <Diamond />
    <span
      style={{
        fontFamily: "'Cinzel',serif",
        fontSize: 11,
        color: "rgba(255,200,60,0.55)",
        letterSpacing: 2,
        whiteSpace: "nowrap",
      }}
    >
      SRİ RAGHAVENDRA SHASTRI
    </span>
    <Diamond />
    <div
      style={{
        flex: 1,
        height: 1,
        background:
          "linear-gradient(90deg,transparent,rgba(255,200,60,0.35),transparent)",
      }}
    />
  </div>
);

const Diamond = () => (
  <div
    style={{
      width: 8,
      height: 8,
      background: gold,
      transform: "rotate(45deg)",
      flexShrink: 0,
      boxShadow: "0 0 6px rgba(245,197,24,0.5)",
    }}
  />
);

const OrnamentDivider = () => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      gap: 10,
      padding: "10px 32px",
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
        background: "rgba(245,197,24,0.6)",
        transform: "rotate(45deg)",
        flexShrink: 0,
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

/* ── Col heading ── */
const ColHeading = ({ children }: { children: React.ReactNode }) => (
  <h3
    style={{
      fontFamily: "'Cinzel',serif",
      fontSize: 13,
      color: gold,
      letterSpacing: "0.8px",
      margin: "0 0 12px",
      paddingBottom: 8,
      borderBottom: `1px solid ${goldFaint}`,
    }}
  >
    {children}
  </h3>
);

/* ── About col ── */
const AboutCol = () => (
  <div>
    {/* Logo */}
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 12,
        marginBottom: 14,
      }}
    >
      <div
        style={{
          width: 52,
          height: 52,
          borderRadius: "50%",
          background: "linear-gradient(145deg,#f5c518,#b8860b)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 24,
          flexShrink: 0,
          border: "2px solid rgba(255,220,80,0.4)",
          boxShadow: "0 0 16px rgba(245,197,24,0.25)",
        }}
      >
        🔯
      </div>
      <div>
        <div
          style={{
            fontFamily: "'Cinzel',serif",
            fontSize: 13,
            fontWeight: 700,
            color: gold,
            lineHeight: 1.3,
          }}
        >
          Sri Raghavendra Shastri
          <br />
          Astrology Center
        </div>
        <div
          style={{
            fontFamily: "'Crimson Pro',serif",
            fontStyle: "italic",
            fontSize: 11,
            color: "rgba(255,220,120,0.6)",
          }}
        >
          ~ Since 1950 ~
        </div>
      </div>
    </div>
    <p style={{ fontSize: 12, color: textMuted, lineHeight: 1.75, margin: 0 }}>
      Ranked among South India's Top 5 Astrologers Raghavendra Shastri helps
      clients understand themselves, their goals, constraints, and potential
      with exceptional astrological wisdom.
    </p>
  </div>
);

/* ── Contact col ── */
const ContactCol = () => (
  <div>
    <ColHeading>Contact Us</ColHeading>
    <ContactRow icon="📞" text="+918073940819 " />
    <ContactRow icon="💬" text="+918073940819" />
    <div style={{ marginTop: 14 }}>
      <span
        style={{
          display: "inline-block",
          fontFamily: "'Cinzel',serif",
          fontSize: 9,
          letterSpacing: 1,
          color: "#1a0a2e",
          background: gold,
          padding: "3px 10px",
          borderRadius: 999,
          marginBottom: 6,
        }}
      >
        Best Astro Guidance
      </span>
      <div
        style={{
          fontSize: 10,
          color: "rgba(255,200,60,0.45)",
          letterSpacing: 1,
          textTransform: "uppercase",
        }}
      >
        Authentic · Reliable · Genuine
      </div>
    </div>
  </div>
);

const ContactRow = ({ icon, text }: { icon: string; text: string }) => (
  <div
    style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}
  >
    <div
      style={{
        width: 28,
        height: 28,
        borderRadius: "50%",
        background: "rgba(245,197,24,0.1)",
        border: "1px solid rgba(255,200,60,0.25)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: 13,
        flexShrink: 0,
      }}
    >
      {icon}
    </div>
    <span style={{ fontSize: 12, color: textMuted }}>{text}</span>
  </div>
);

/* ── Generic list col ── */
const ListCol = ({ title, items }: { title: string; items: string[] }) => (
  <div>
    <ColHeading>{title}</ColHeading>
    <ul
      style={{
        listStyle: "none",
        margin: 0,
        padding: 0,
        display: "flex",
        flexDirection: "column",
        gap: 8,
      }}
    >
      {items.map((item) => (
        <li
          key={item}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            fontSize: 12,
            color: textMuted,
          }}
        >
          <span
            style={{ color: gold, fontSize: 14, lineHeight: 1, flexShrink: 0 }}
          >
            ›
          </span>
          {item}
        </li>
      ))}
    </ul>
  </div>
);

/* ── Copyright bar ── */
const CopyrightBar = () => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      flexWrap: "wrap",
      gap: 10,
      padding: "14px 32px",
      background: "rgba(0,0,0,0.45)",
      borderTop: "1px solid rgba(255,100,50,0.25)",
    }}
  >
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 10,
        flexWrap: "wrap",
      }}
    >
      <span style={{ fontSize: 11, color: textDim }}>
        Designed &amp; Developed by Eswar
      </span>
      <a
        href="https://wa.me/918886921826?text=Hello%20Pro%20Daddy%20Agency"
        style={{ textDecoration: "none" }}
      >
        <button
          style={{
            background: gold,
            color: "#1a0a2e",
            fontFamily: "'Nunito',sans-serif",
            fontWeight: 700,
            fontSize: 11,
            padding: "4px 14px",
            borderRadius: 6,
            border: "none",
            cursor: "pointer",
          }}
        >
          Pro Daddy Agency
        </button>
      </a>
    </div>
    <div style={{ fontSize: 11, color: textDim, textAlign: "right" }}>
      © {new Date().getFullYear()}{" "}
      <a
        href="https://www.sriraghavendrashastri.in"
        target="_blank"
        rel="noreferrer"
        style={{ color: gold, textDecoration: "none" }}
      >
        www.sriraghavendrashastri.in
      </a>{" "}
      — All Rights Reserved.
    </div>
  </div>
);
