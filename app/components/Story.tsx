import PhotoStack from "./PhotoStack";

export default function Story() {
  return (
    <section id="about" className="about section" aria-labelledby="about-heading">
      <div className="wrap about-inner">
        <div className="bio">
          <p className="eyebrow">02 / About me</p>
          <h2 id="about-heading">Hi, I’m <em>Mohit.</em></h2>
          <p>
            I’m a software engineer from Jammu. I studied computer science at VIT Chennai, specialising in AI and machine learning.
          </p>
          <p>
            At Relu Consultancy, I worked on lead routing and data collection. A lot of my time went into the details that make automation reliable. If a job stops halfway through, can it pick up where it left off? What happens when the same lead arrives twice?
          </p>
          <p>
            Lately, I’ve been building VYRN, a fitness coach for the days when yesterday’s training plan doesn’t match how I feel today.
          </p>
          <p>On weekends, you’ll often find me in the hills with friends, sometimes with a camera.</p>
        </div>
        <PhotoStack />
      </div>
    </section>
  );
}
