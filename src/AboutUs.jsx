import './AboutUs.css';

function AboutUs() {
  return (
    <section className="about-us" aria-label="About Paradise Nursery">
      <p className="about-us-lead">
        Welcome to Paradise Nursery, where green meets serenity.
      </p>

      <h2>Our story</h2>
      <p>
        Paradise Nursery began with a simple belief: every home feels better
        with something growing in it. We bring together indoor plants for every
        kind of room, from bright kitchens to quiet, shaded corners.
      </p>

      <h2>Our mission</h2>
      <p>
        We want to make indoor gardening easy and enjoyable for everyone, and to
        help people build a closer, more sustainable relationship with nature.
      </p>

      <h2>Why shop with us</h2>
      <ul>
        <li>A focused selection of foliage, fragrant and easy-care plants.</li>
        <li>Clear descriptions that help you match a plant to your space.</li>
        <li>Options for beginners and experienced plant lovers alike.</li>
      </ul>
    </section>
  );
}

export default AboutUs;
