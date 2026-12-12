
import { Link } from 'react-router-dom'

function Home() {
  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow"><span className="eyebrow-dot" /> A marketplace for the considered</span>
          <h1>Find your next<br /><em>favorite thing.</em></h1>
          <p>Thoughtful finds, made by independent sellers. Discover something lovely, or give your own creations a place to shine.</p>
          <div className="hero-actions">
            <Link className="button button-dark" to="/products">
              Explore the shop <span aria-hidden="true">↗</span>
            </Link>
            <Link className="text-link" to="/register">Start selling <span aria-hidden="true">→</span></Link>
          </div>
          <div className="hero-note">
            <span className="note-avatars" aria-hidden="true"><i>J</i><i>M</i><i>A</i></span>
            <span>A little marketplace with a lot of heart.</span>
          </div>
        </div>
        <div className="hero-art" aria-label="Illustration of a thoughtfully wrapped parcel">
          <div className="art-sun" />
          <div className="art-shadow" />
          <div className="art-box">
            <div className="box-ribbon" />
            <div className="box-label"><span>made with care</span><strong>GOOD<br />THINGS</strong><i>✳</i></div>
          </div>
          <div className="art-flower flower-one">✳</div>
          <div className="art-flower flower-two">✿</div>
          <span className="art-caption">a good thing, found.</span>
          <span className="art-sparkle sparkle-one">✦</span>
          <span className="art-sparkle sparkle-two">✳</span>
        </div>
      </section>

      <section className="intro-strip" aria-label="Marketplace highlights">
        <div><span className="strip-number">01</span><span><strong>Independent by nature</strong><small>Support the makers behind the good stuff.</small></span></div>
        <div><span className="strip-number">02</span><span><strong>Easy to explore</strong><small>One little home for all kinds of finds.</small></span></div>
        <div><span className="strip-number">03</span><span><strong>Ready for your ideas</strong><small>Bring your shop to life in a few steps.</small></span></div>
      </section>

      <section className="home-bottom">
        <div>
          <span className="eyebrow">Good finds, good people</span>
          <h2>There’s room for your kind of good.</h2>
        </div>
        <Link className="button button-light" to="/register">Join the marketplace <span aria-hidden="true">↗</span></Link>
      </section>
    </div>
  )
}

export default Home