const capabilities = [
  { number: "01", title: "Discover", text: "Explore products, makers and brands across a wide range of categories — all in one place." },
  { number: "02", title: "Connect", text: "Bring buyers and sellers closer with clear storefronts, product information and direct discovery." },
  { number: "03", title: "Trade", text: "Build a foundation for cross-border commerce, with local markets connected to a wider world." },
  { number: "04", title: "Grow", text: "Give independent businesses and established brands room to reach new audiences." },
];

const categories = [
  ["Technology", "Devices, accessories and everyday innovation", "✳"],
  ["Fashion", "Clothing, footwear and personal style", "◈"],
  ["Home & living", "Furniture, decor and useful essentials", "⌂"],
  ["Beauty & care", "Beauty, wellness and personal care", "✧"],
  ["Sports & outdoors", "Equipment, activity and adventure", "↗"],
  ["Art & collectibles", "Unique pieces, craft and culture", "◎"],
];

const audiences = [
  { title: "For buyers", text: "A simpler way to discover new products, compare possibilities and find sellers beyond familiar borders." },
  { title: "For sellers", text: "A digital showcase to present products, tell your story and prepare to reach customers in new markets." },
  { title: "For partners", text: "A platform vision designed to bring commerce, services and communities together." },
];

export default function HomePage() {
  return (
    <main>
      <header className="site-header">
        <a href="#top" className="brand" aria-label="MASU home">MASU<span>.</span></a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#platform">Platform</a><a href="#categories">Categories</a><a href="#global">Global vision</a><a href="#about">About</a>
        </nav>
        <a className="header-cta" href="#contact">Partner with us <span>↗</span></a>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" /> GLOBAL UNIVERSAL MARKETPLACE</p>
          <h1>One world.<br/><em>More ways</em> to discover.</h1>
          <p className="hero-lead">MASU is a vision for a connected marketplace — bringing products, people and opportunities closer, wherever business begins.</p>
          <div className="hero-actions"><a className="button button-dark" href="#platform">Discover MASU <span>↘</span></a><a className="text-link" href="#about">Get to know us <span>→</span></a></div>
          <div className="hero-note"><span className="note-line" /> A marketplace without borders in mind.</div>
        </div>
        <div className="hero-art" aria-label="Abstract global marketplace illustration">
          <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" /><div className="art-orbit orbit-three" />
          <div className="art-sun" />
          <div className="art-card art-card-top"><span className="art-card-icon">✳</span><span>DISCOVER<br/>SOMETHING NEW</span></div>
          <div className="art-globe"><div className="globe-lat lat-one"/><div className="globe-lat lat-two"/><div className="globe-lon lon-one"/><div className="globe-lon lon-two"/><span className="globe-star">✦</span></div>
          <div className="art-card art-card-bottom"><span className="mini-dot"/> CONNECTING MARKETS <b>↗</b></div>
          <span className="art-coordinate coordinate-one">35°N / 45°E</span><span className="art-coordinate coordinate-two">A WORLD OF POSSIBILITY</span>
        </div>
      </section>

      <section className="ticker" aria-label="MASU values"><div>DISCOVER <i>✳</i> CONNECT <i>✳</i> TRADE <i>✳</i> GROW <i>✳</i> DISCOVER <i>✳</i> CONNECT <i>✳</i> TRADE <i>✳</i> GROW <i>✳</i></div></section>

      <section className="section platform-section" id="platform">
        <div className="section-heading"><div><p className="eyebrow">THE MASU PLATFORM</p><h2>More than a marketplace.<br/><em>A meeting place.</em></h2></div><p className="section-intro">A unified digital destination designed to make global discovery feel closer, clearer and more accessible.</p></div>
        <div className="capability-grid">{capabilities.map((item) => <article className="capability" key={item.number}><span className="item-number">{item.number}</span><div><h3>{item.title}</h3><p>{item.text}</p></div><span className="item-arrow">↗</span></article>)}</div>
      </section>

      <section className="category-section" id="categories">
        <div className="section category-inner"><div className="section-heading category-heading"><div><p className="eyebrow">EXPLORE POSSIBILITIES</p><h2>Many worlds.<br/><em>One destination.</em></h2></div><p className="section-intro">From everyday essentials to distinctive finds, MASU is envisioned as a home for diverse categories and global tastes.</p></div>
          <div className="category-grid">{categories.map(([name, desc, icon], index) => <article className="category-card" key={name}><span className="category-index">0{index + 1}</span><span className="category-icon">{icon}</span><h3>{name}</h3><p>{desc}</p><span className="category-arrow">↗</span></article>)}</div>
        </div>
      </section>

      <section className="section audience-section">
        <p className="eyebrow">BUILT AROUND PEOPLE</p><div className="audience-heading"><h2>Every side of<br/><em>the opportunity.</em></h2><p>Commerce works best when everyone has a place at the table. MASU aims to create value across the marketplace community.</p></div>
        <div className="audience-grid">{audiences.map((item, index) => <article className="audience-card" key={item.title}><span>0{index + 1} / COMMUNITY</span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
      </section>

      <section className="global-section" id="global"><div className="global-map"><div className="map-ring ring-a"/><div className="map-ring ring-b"/><div className="map-core">M<span>A</span>SU</div><i className="map-point point-a"/><i className="map-point point-b"/><i className="map-point point-c"/><i className="map-point point-d"/></div><div className="global-copy"><p className="eyebrow">A GLOBAL OUTLOOK</p><h2>Local roots.<br/><em>Global reach.</em></h2><p>MASU is being shaped with an international future in mind: multiple markets, languages and currencies, supported by a connected commerce experience.</p><div className="global-tags"><span>Multi-market</span><span>Multilingual</span><span>Cross-border vision</span></div></div></section>

      <section className="about-section section" id="about"><div className="about-mark">M.</div><div><p className="eyebrow">ABOUT MASU</p><h2>Making the world<br/>feel <em>closer.</em></h2></div><div className="about-copy"><p>MASU stands for a more connected way to discover and exchange. Our ambition is to create a universal marketplace where people, products and possibilities can meet across borders.</p><p className="small-note">We are building the foundation and shaping the next chapters of the MASU vision.</p></div></section>

      <section className="contact-section" id="contact"><div><p className="eyebrow">LET'S BUILD CONNECTIONS</p><h2>Have a place<br/>in the <em>MASU story?</em></h2><p className="contact-lead">We welcome conversations with future partners, sellers and people who share a global outlook.</p></div><a href="#top" className="contact-link">Explore the vision <span>↑</span></a></section>

      <footer className="footer"><a href="#top" className="brand">MASU<span>.</span></a><p>GLOBAL UNIVERSAL MARKETPLACE</p><span>© {new Date().getFullYear()} MASU. A world of possibilities.</span></footer>
    </main>
  );
}
