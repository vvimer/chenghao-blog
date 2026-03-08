import { useState } from "react";

const SITE = {
  name: "成昊",
  nameEn: "Cheng Hao",
  tagline: "产品经理 · 创造者 · 终身学习者",
  bio: `我是成昊，一个对世界充满好奇心的产品经理。白天构建商业产品，夜晚探索自己的创意想法。我相信好的产品源于对人的理解，而好的人生源于持续的创造。这里是我记录思考、分享作品、与世界对话的地方。`,
};

const POSTS = [
  {
    id: 1,
    title: "当产品经理开始 Vibe Coding",
    date: "2026.03.08",
    tag: "创造",
    summary:
      "一个不会写代码的产品经理，如何在一个周末把脑海中的想法变成可以分享的产品？这是我的 vibe coding 初体验。",
    readTime: "8 分钟",
  },
  {
    id: 2,
    title: "搜索推荐系统中的人工干预哲学",
    date: "2026.02.20",
    tag: "产品",
    summary:
      "算法决定了用户看到什么，但运营决定了算法应该被如何校准。聊聊我对搜推运营本质的思考。",
    readTime: "12 分钟",
  },
  {
    id: 3,
    title: "我的 2025 年度书单",
    date: "2026.01.15",
    tag: "阅读",
    summary:
      "这一年读了 30 本书，有 5 本深刻地改变了我的思维方式。特别推荐给同样在产品与创造之间探索的朋友。",
    readTime: "6 分钟",
  },
  {
    id: 4,
    title: "从零到一：我的第一个微信小程序",
    date: "2025.12.03",
    tag: "创造",
    summary:
      "备案、开发、审核、上线——一个完整的踩坑记录。献给每一个想要把想法变成现实的非技术人。",
    readTime: "10 分钟",
  },
  {
    id: 5,
    title: "为什么我选择建一个个人网站",
    date: "2025.11.18",
    tag: "随想",
    summary:
      "在社交媒体的时代，拥有一个属于自己的角落，用自己的节奏表达，是一种奢侈，也是一种必要。",
    readTime: "5 分钟",
  },
];

const TAGS = ["全部", "创造", "产品", "阅读", "随想"];

const theme = {
  bg: "#FAFAF8",
  surface: "#FFFFFF",
  text: "#1A1A1A",
  textSecondary: "#6B6B6B",
  textTertiary: "#9A9A9A",
  accent: "#2D2D2D",
  border: "#E8E6E3",
  borderLight: "#F0EEEB",
  tagBg: "#F5F3F0",
  hover: "#F7F6F4",
};

const styles = {
  page: {
    minHeight: "100vh",
    backgroundColor: theme.bg,
    fontFamily: "'Noto Sans SC', sans-serif",
    color: theme.text,
    WebkitFontSmoothing: "antialiased",
  },
  header: {
    position: "sticky",
    top: 0,
    zIndex: 100,
    backgroundColor: "rgba(250, 250, 248, 0.92)",
    backdropFilter: "blur(12px)",
    WebkitBackdropFilter: "blur(12px)",
    borderBottom: `1px solid ${theme.borderLight}`,
  },
  headerInner: {
    maxWidth: 900,
    margin: "0 auto",
    padding: "18px 32px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  logo: {
    fontFamily: "'Playfair Display', 'Noto Serif SC', serif",
    fontSize: 20,
    fontWeight: 700,
    color: theme.text,
    letterSpacing: "-0.02em",
    cursor: "pointer",
    display: "flex",
    alignItems: "baseline",
    gap: 10,
  },
  logoSub: {
    fontFamily: "'Noto Sans SC', sans-serif",
    fontSize: 11,
    fontWeight: 300,
    color: theme.textTertiary,
    letterSpacing: "0.08em",
    textTransform: "uppercase",
  },
  nav: {
    display: "flex",
    gap: 32,
  },
  navItem: (active) => ({
    fontSize: 14,
    fontWeight: active ? 500 : 400,
    color: active ? theme.text : theme.textSecondary,
    cursor: "pointer",
    padding: "4px 0",
    borderBottom: active ? `1.5px solid ${theme.text}` : "1.5px solid transparent",
    transition: "all 0.2s ease",
    letterSpacing: "0.02em",
  }),
  hero: {
    maxWidth: 900,
    margin: "0 auto",
    padding: "80px 32px 60px",
  },
  heroName: {
    fontFamily: "'Playfair Display', 'Noto Serif SC', serif",
    fontSize: 48,
    fontWeight: 700,
    color: theme.text,
    letterSpacing: "-0.03em",
    lineHeight: 1.1,
    marginBottom: 8,
  },
  heroNameCn: {
    fontFamily: "'Noto Serif SC', serif",
    fontSize: 44,
    fontWeight: 700,
  },
  heroTagline: {
    fontSize: 15,
    color: theme.textSecondary,
    fontWeight: 300,
    letterSpacing: "0.12em",
    marginBottom: 36,
    marginTop: 12,
  },
  heroBio: {
    fontSize: 16,
    lineHeight: 1.9,
    color: theme.textSecondary,
    maxWidth: 620,
    fontWeight: 300,
  },
  divider: {
    maxWidth: 900,
    margin: "0 auto",
    padding: "0 32px",
  },
  dividerLine: {
    height: 1,
    backgroundColor: theme.border,
  },
  section: {
    maxWidth: 900,
    margin: "0 auto",
    padding: "48px 32px 80px",
  },
  sectionHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 40,
  },
  sectionTitle: {
    fontFamily: "'Noto Serif SC', serif",
    fontSize: 22,
    fontWeight: 600,
    color: theme.text,
    letterSpacing: "0.02em",
  },
  tagFilters: {
    display: "flex",
    gap: 6,
  },
  tagBtn: (active) => ({
    fontSize: 13,
    padding: "6px 16px",
    borderRadius: 20,
    border: "none",
    cursor: "pointer",
    fontFamily: "'Noto Sans SC', sans-serif",
    fontWeight: active ? 500 : 300,
    backgroundColor: active ? theme.accent : theme.tagBg,
    color: active ? "#fff" : theme.textSecondary,
    transition: "all 0.25s ease",
    letterSpacing: "0.04em",
  }),
  postList: {
    display: "flex",
    flexDirection: "column",
    gap: 0,
  },
  postItem: {
    padding: "32px 0",
    borderBottom: `1px solid ${theme.borderLight}`,
    cursor: "pointer",
    transition: "all 0.2s ease",
  },
  postMeta: {
    display: "flex",
    alignItems: "center",
    gap: 16,
    marginBottom: 12,
  },
  postTag: {
    fontSize: 12,
    fontWeight: 500,
    color: theme.textSecondary,
    backgroundColor: theme.tagBg,
    padding: "3px 10px",
    borderRadius: 4,
    letterSpacing: "0.06em",
  },
  postDate: {
    fontSize: 13,
    color: theme.textTertiary,
    fontWeight: 300,
    fontVariantNumeric: "tabular-nums",
  },
  postReadTime: {
    fontSize: 13,
    color: theme.textTertiary,
    fontWeight: 300,
  },
  postTitle: {
    fontFamily: "'Noto Serif SC', serif",
    fontSize: 22,
    fontWeight: 600,
    color: theme.text,
    lineHeight: 1.45,
    marginBottom: 10,
    letterSpacing: "0.01em",
    transition: "color 0.2s ease",
  },
  postSummary: {
    fontSize: 15,
    lineHeight: 1.75,
    color: theme.textSecondary,
    fontWeight: 300,
    maxWidth: 680,
  },
  footer: {
    maxWidth: 900,
    margin: "0 auto",
    padding: "40px 32px",
    borderTop: `1px solid ${theme.border}`,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  footerText: {
    fontSize: 13,
    color: theme.textTertiary,
    fontWeight: 300,
    letterSpacing: "0.02em",
  },
  footerLinks: {
    display: "flex",
    gap: 24,
  },
  footerLink: {
    fontSize: 13,
    color: theme.textTertiary,
    fontWeight: 400,
    cursor: "pointer",
    transition: "color 0.2s ease",
    textDecoration: "none",
  },
  aboutPage: {
    maxWidth: 900,
    margin: "0 auto",
    padding: "80px 32px",
  },
  aboutTitle: {
    fontFamily: "'Noto Serif SC', serif",
    fontSize: 32,
    fontWeight: 600,
    color: theme.text,
    marginBottom: 48,
    letterSpacing: "0.01em",
  },
  aboutContent: {
    maxWidth: 620,
  },
  aboutSection: {
    marginBottom: 40,
  },
  aboutSubtitle: {
    fontSize: 13,
    fontWeight: 500,
    color: theme.textTertiary,
    letterSpacing: "0.16em",
    textTransform: "uppercase",
    marginBottom: 16,
  },
  aboutText: {
    fontSize: 16,
    lineHeight: 2,
    color: theme.textSecondary,
    fontWeight: 300,
  },
  readMore: {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    fontSize: 14,
    color: theme.text,
    fontWeight: 500,
    marginTop: 16,
    letterSpacing: "0.02em",
    opacity: 0,
    transform: "translateX(-4px)",
    transition: "all 0.3s ease",
  },
};

const Arrow = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M3 8h10M9 4l4 4-4 4" />
  </svg>
);

export default function App() {
  const [page, setPage] = useState("home");
  const [activeTag, setActiveTag] = useState("全部");
  const [hoveredPost, setHoveredPost] = useState(null);

  const filteredPosts =
    activeTag === "全部" ? POSTS : POSTS.filter((p) => p.tag === activeTag);

  return (
    <div style={styles.page}>
      {/* Header */}
      <header style={styles.header}>
        <div style={styles.headerInner}>
          <div style={styles.logo} onClick={() => { setPage("home"); setActiveTag("全部"); }}>
            <span style={styles.heroNameCn}>成昊</span>
            <span style={styles.logoSub}>chenghao</span>
          </div>
          <nav style={styles.nav}>
            <span
              style={styles.navItem(page === "home")}
              onClick={() => setPage("home")}
              onMouseEnter={(e) => page !== "home" && (e.target.style.color = theme.text)}
              onMouseLeave={(e) => page !== "home" && (e.target.style.color = theme.textSecondary)}
            >
              文章
            </span>
            <span
              style={styles.navItem(page === "about")}
              onClick={() => setPage("about")}
              onMouseEnter={(e) => page !== "about" && (e.target.style.color = theme.text)}
              onMouseLeave={(e) => page !== "about" && (e.target.style.color = theme.textSecondary)}
            >
              关于
            </span>
          </nav>
        </div>
      </header>

      {page === "home" ? (
        <>
          {/* Hero */}
          <section style={styles.hero}>
            <div style={{ display: "flex", alignItems: "baseline", gap: 16, flexWrap: "wrap" }}>
              <h1 style={styles.heroName}>
                <span style={styles.heroNameCn}>成昊</span>
                <span style={{ fontWeight: 400, fontSize: 36, marginLeft: 12, opacity: 0.3 }}>|</span>
                <span style={{ fontSize: 36, marginLeft: 12, fontStyle: "italic", fontWeight: 400 }}>Cheng Hao</span>
              </h1>
            </div>
            <p style={styles.heroTagline}>{SITE.tagline}</p>
            <p style={styles.heroBio}>{SITE.bio}</p>
          </section>

          {/* Divider */}
          <div style={styles.divider}>
            <div style={styles.dividerLine} />
          </div>

          {/* Posts Section */}
          <section style={styles.section}>
            <div style={styles.sectionHeader}>
              <h2 style={styles.sectionTitle}>近期文章</h2>
              <div style={styles.tagFilters}>
                {TAGS.map((tag) => (
                  <button
                    key={tag}
                    style={styles.tagBtn(activeTag === tag)}
                    onClick={() => setActiveTag(tag)}
                    onMouseEnter={(e) => {
                      if (activeTag !== tag) {
                        e.target.style.backgroundColor = theme.border;
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (activeTag !== tag) {
                        e.target.style.backgroundColor = theme.tagBg;
                      }
                    }}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>

            <div style={styles.postList}>
              {filteredPosts.map((post) => (
                <article
                  key={post.id}
                  style={{
                    ...styles.postItem,
                    backgroundColor: hoveredPost === post.id ? theme.hover : "transparent",
                    paddingLeft: hoveredPost === post.id ? 16 : 0,
                    paddingRight: hoveredPost === post.id ? 16 : 0,
                    marginLeft: hoveredPost === post.id ? -16 : 0,
                    marginRight: hoveredPost === post.id ? -16 : 0,
                    borderRadius: hoveredPost === post.id ? 8 : 0,
                  }}
                  onMouseEnter={() => setHoveredPost(post.id)}
                  onMouseLeave={() => setHoveredPost(null)}
                >
                  <div style={styles.postMeta}>
                    <span style={styles.postTag}>{post.tag}</span>
                    <span style={styles.postDate}>{post.date}</span>
                    <span style={{ color: theme.borderLight }}>·</span>
                    <span style={styles.postReadTime}>{post.readTime}</span>
                  </div>
                  <h3
                    style={{
                      ...styles.postTitle,
                      color: hoveredPost === post.id ? "#000" : theme.text,
                    }}
                  >
                    {post.title}
                  </h3>
                  <p style={styles.postSummary}>{post.summary}</p>
                  <div
                    style={{
                      ...styles.readMore,
                      opacity: hoveredPost === post.id ? 1 : 0,
                      transform: hoveredPost === post.id ? "translateX(0)" : "translateX(-4px)",
                    }}
                  >
                    阅读全文 <Arrow />
                  </div>
                </article>
              ))}
            </div>
          </section>
        </>
      ) : (
        /* About Page */
        <section style={styles.aboutPage}>
          <h1 style={styles.aboutTitle}>关于我</h1>
          <div style={styles.aboutContent}>
            <div style={styles.aboutSection}>
              <p style={styles.aboutSubtitle}>我是谁</p>
              <p style={styles.aboutText}>
                我是成昊，一个在电商行业深耕搜索推荐领域的产品经理。我的日常工作是思考如何让用户更高效地找到想要的东西——这听起来简单，但背后是算法、运营、用户心理的复杂交织。
              </p>
            </div>
            <div style={styles.aboutSection}>
              <p style={styles.aboutSubtitle}>工作之外</p>
              <p style={styles.aboutText}>
                我是一个充满好奇心的创造者。我喜欢把脑海中的想法变成可以触摸的产品——一个小工具、一个小程序、一个有趣的网页。Vibe coding 是我正在探索的方向：用自然语言驱动 AI 来实现我的天马行空。
              </p>
            </div>
            <div style={styles.aboutSection}>
              <p style={styles.aboutSubtitle}>这个网站</p>
              <p style={styles.aboutText}>
                这里是我的个人空间。我会在这里记录对产品的思考、分享我的创造过程、推荐打动我的书和工具。如果你也是一个喜欢思考和创造的人，希望我们能在这里产生一些有意义的共鸣。
              </p>
            </div>
            <div style={styles.aboutSection}>
              <p style={styles.aboutSubtitle}>联系我</p>
              <p style={styles.aboutText}>
                你可以在{" "}
                <span style={{ fontWeight: 500, color: theme.text, borderBottom: `1px solid ${theme.border}`, paddingBottom: 1 }}>X (Twitter)</span>
                {" "}和{" "}
                <span style={{ fontWeight: 500, color: theme.text, borderBottom: `1px solid ${theme.border}`, paddingBottom: 1 }}>小红书</span>
                {" "}上找到我，或者直接给我写邮件。
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer style={styles.footer}>
        <span style={styles.footerText}>© 2026 成昊 · 用好奇心构建世界</span>
        <div style={styles.footerLinks}>
          <span
            style={styles.footerLink}
            onMouseEnter={(e) => (e.target.style.color = theme.text)}
            onMouseLeave={(e) => (e.target.style.color = theme.textTertiary)}
          >
            X
          </span>
          <span
            style={styles.footerLink}
            onMouseEnter={(e) => (e.target.style.color = theme.text)}
            onMouseLeave={(e) => (e.target.style.color = theme.textTertiary)}
          >
            小红书
          </span>
          <span
            style={styles.footerLink}
            onMouseEnter={(e) => (e.target.style.color = theme.text)}
            onMouseLeave={(e) => (e.target.style.color = theme.textTertiary)}
          >
            邮箱
          </span>
        </div>
      </footer>
    </div>
  );
}
