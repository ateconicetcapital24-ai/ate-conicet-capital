const instagram = "https://www.instagram.com/ateconicetcapitalok/";
const sections = [
  { title: "Institucional", intro: "Conocé nuestra organización, sus espacios y herramientas.", links: ["Junta Interna Electa", "Memoria", "Boletines de la Junta Interna", "Comisiones"] },
  { title: "Cuerpos de delegados", intro: "Organización y representación en los distintos lugares de trabajo.", links: ["Centenario - FAUBA", "CITRA", "CNEA - UNSAM", "Exactas - IBYME - INGEBI", "Filosofía y Letras", "Saavedra 15", "Sede Central", "Sociales"] },
  { title: "Acción social", intro: "Iniciativas y herramientas para acompañarnos.", links: ["Servicios", "Campañas: kits escolares, colonia y regalos"] },
  { title: "Evaluación", intro: "Materiales para acompañar los procesos de evaluación.", links: ["Modelos de recursos de reconsideración"] },
  { title: "Formación", intro: "Materiales, encuentros y propuestas de formación sindical." , links: ["Próximamente: materiales y actividades"] },
  { title: "Gremiales", intro: "Normativa y herramientas para la vida gremial.", links: ["Reglamentos y Estatutos"] },
  { title: "Descuentos", intro: "Convenios y beneficios para afiliadas y afiliados.", links: ["Convenios y beneficios"] },
  { title: "Contacto", intro: "Canales para comunicarte con la Junta Interna.", links: ["Correo electrónico", "Redes sociales"] }
];

function Arrow() { return <span aria-hidden="true">↗</span>; }

export default function Home() {
  return (
    <main>
      <div className="topline"><div className="container top-inner"><span>ATE · CONICET · CAPITAL</span><a href={instagram} target="_blank" rel="noreferrer">Instagram <Arrow /></a></div></div>
      <header className="container header">
        <a className="brand" href="#inicio" aria-label="ATE CONICET Capital, inicio"><span className="brand-mark">ATE</span><span className="brand-name">CONICET <b>CAPITAL</b></span></a>
        <nav aria-label="Navegación principal"><a href="#institucional">Institucional</a><a href="#secciones">Áreas</a><a href="#contacto">Contacto</a></nav>
        <a className="button button-small" href="#afiliacion">Quiero afiliarme <Arrow /></a>
      </header>

      <section className="hero" id="inicio">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow"><span /> JUNTA INTERNA · ATE CONICET CAPITAL</p>
            <h1>La organización<br />se construye <em>entre</em><br />todas y todos.</h1>
            <p className="hero-lead">Un espacio colectivo para defender nuestros derechos, fortalecer la organización y construir mejores condiciones de trabajo en el CONICET.</p>
            <div className="hero-actions"><a className="button" href="#afiliacion">Quiero afiliarme <Arrow /></a><a className="text-link" href="#institucional">Conocé la Junta Interna <span>↓</span></a></div>
          </div>
          <div className="hero-art" aria-label="ATE CONICET Capital">
            <div className="art-circle circle-one" /><div className="art-circle circle-two" />
            <div className="art-label">ORGANIZACIÓN<br />· SOLIDARIDAD ·<br />LUCHA COLECTIVA</div>
            <div className="art-big">ATE<span>+</span></div>
            <div className="art-bottom">CONICET CAPITAL <span>✳</span></div>
          </div>
        </div>
      </section>

      <section className="ticker" aria-label="Nuestros principios"><div className="container ticker-inner"><span>DEFENSA DE LO PÚBLICO</span><b>✳</b><span>DERECHOS LABORALES</span><b>✳</b><span>ORGANIZACIÓN COLECTIVA</span><b>✳</b><span>CIENCIA Y SOBERANÍA</span></div></section>

      <section className="section container" id="institucional">
        <div className="section-heading"><div><p className="eyebrow">QUIÉNES SOMOS</p><h2>Una Junta Interna<br /><em>en movimiento.</em></h2></div><p className="section-intro">Somos trabajadoras y trabajadores organizados en ATE dentro del CONICET. Construimos representación, solidaridad y acción colectiva desde cada lugar de trabajo.</p></div>
        <div className="memory-feature"><div><p className="eyebrow light">MEMORIA Y BALANCE</p><h3>La historia de lo que hacemos, también construye lo que viene.</h3><p>Compartimos documentos de nuestra acción gremial y los pasos que fuimos dando colectivamente.</p></div><div className="memory-links"><a href="https://drive.google.com/file/d/1DlraQuwxdAMXFaOSL-ugp9e5NkPvaIjE/view?usp=sharing" target="_blank" rel="noreferrer"><span>2024—2026</span><b>Balance de nuestra acción gremial <Arrow /></b></a><a href="https://drive.google.com/file/d/1BVNQSYAJk80RqDGLo9Vpfqgsb4Zayu73/view?usp=sharing" target="_blank" rel="noreferrer"><span>2024</span><b>Memoria anual <Arrow /></b></a></div></div>
      </section>

      <section className="section section-soft" id="secciones"><div className="container"><div className="section-heading compact"><div><p className="eyebrow">RECURSOS Y ORGANIZACIÓN</p><h2>Todo lo que<br /><em>necesitás saber.</em></h2></div><p className="section-intro">Recorré nuestras áreas y encontrá información, documentos y herramientas.</p></div>
        <div className="cards">{sections.map((section, index) => <article className="info-card" key={section.title}><div className="card-number">{String(index + 1).padStart(2, "0")} <span>↗</span></div><h3>{section.title}</h3><p>{section.intro}</p><ul>{section.links.map(link => <li key={link}>{link}</li>)}</ul></article>)}</div>
      </div></section>

      <section className="social-section container"><div><p className="eyebrow">SEGUINOS DE CERCA</p><h2>La actualidad<br />también está en <em>redes.</em></h2><p className="section-intro">Novedades, convocatorias y actividades de ATE CONICET Capital.</p><a className="button" href={instagram} target="_blank" rel="noreferrer">Ir a Instagram <Arrow /></a></div><a className="instagram-panel" href={instagram} target="_blank" rel="noreferrer"><span className="ig-icon">◎</span><span className="ig-kicker">NUESTRAS REDES</span><strong>@ateconicetcapitalok</strong><span className="ig-follow">Seguinos para enterarte de las novedades <Arrow /></span></a></section>

      <section className="join" id="afiliacion"><div className="container join-inner"><div><p className="eyebrow light">SUMATE A LA ORGANIZACIÓN</p><h2>Los derechos se<br />defienden <em>en colectivo.</em></h2></div><div className="join-cta"><p>Afiliarte es fortalecer una herramienta colectiva para defender nuestros derechos y construir mejores condiciones de trabajo.</p><a className="button button-white" href="#contacto">Quiero afiliarme <Arrow /></a></div></div></section>

      <footer id="contacto"><div className="container footer-main"><a className="brand footer-brand" href="#inicio"><span className="brand-mark">ATE</span><span className="brand-name">CONICET <b>CAPITAL</b></span></a><div><p className="eyebrow light">CONTACTO</p><p>¿Tenés una consulta o querés acercarte?</p><a href={instagram} target="_blank" rel="noreferrer">Escribinos por Instagram <Arrow /></a></div><div><p className="eyebrow light">REDES SOCIALES</p><a href={instagram} target="_blank" rel="noreferrer">Instagram <Arrow /></a></div></div><div className="container footer-bottom"><span>ATE CONICET CAPITAL</span><span>Organización · Solidaridad · Lucha colectiva</span></div></footer>
    </main>
  );
}
