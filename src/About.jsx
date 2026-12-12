

function About() {
  return (
    <section className="story-page">
      <span className="eyebrow">A small space for good things</span>
      <h1>Good finds should<br /><em>feel good.</em></h1>
      <p className="story-lead">Goodfinds is a simple place to discover products from independent sellers, and an easy way for makers to share what they create.</p>
      <div className="story-grid">
        <article><span>01</span><h2>Browse with curiosity</h2><p>Explore the products in our shared marketplace. Sign in to see the current collection.</p></article>
        <article><span>02</span><h2>Make a little space</h2><p>Join as a seller to add your products, update your listings, and manage your own shop.</p></article>
        <article><span>03</span><h2>Keep it simple</h2><p>We focus on the essentials: a clear product catalog and a straightforward way to share it.</p></article>
      </div>
    </section>
  )
}

export default About