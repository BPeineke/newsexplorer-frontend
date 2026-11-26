export default function About() {
  return (
    <section className="page-width about" aria-labelledby="about-title">
      <div className="about__portrait" aria-hidden="true">BP</div>
      <div className="about__copy">
        <h2 id="about-title">About the author</h2>
        <p>I’m Bjorn Peineke, a software engineering student at TripleTen. I’m building NewsExplorer as my final project.</p>
      </div>
    </section>
  )
}
