import { Sprout, HeartHandshake, Sun } from "lucide-react";

export default function AboutUs() {
  return (
    <section className="about-page">
      <p className="eyebrow">ROOTED IN A LOVE OF GREEN</p>
      <h1>Growing happier spaces, one plant at a time.</h1>
      <p className="about-lead">
        Paradise Nursery makes it easier to bring the calm, colour, and character
        of nature into everyday spaces. We curate welcoming houseplants for new
        plant parents and experienced growers alike.
      </p>
      <div className="values-grid">
        <article><Sprout /><h2>Thoughtful selection</h2><p>We focus on beautiful indoor plants with clear care guidance to help them thrive.</p></article>
        <article><HeartHandshake /><h2>Friendly guidance</h2><p>We believe every question is welcome and every plant journey deserves support.</p></article>
        <article><Sun /><h2>Greener living</h2><p>Small touches of greenery can make a home feel more personal, peaceful, and alive.</p></article>
      </div>
    </section>
  );
}