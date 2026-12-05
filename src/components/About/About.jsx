import authorPhoto from '../../images/author-bjorn.jpg'

export default function About() {
  return (
    <section className="page-width about" aria-labelledby="about-title">
      <img className="about__portrait" src={authorPhoto} alt="Bjorn Peineke" width="288" height="288" loading="lazy" />
      <div className="about__copy">
        <h2 id="about-title">About the author</h2>
        <p>I’m Bjorn Peineke, a software engineering student at TripleTen. I’m building NewsExplorer as my final project.</p>
      </div>
    </section>
  )
}
