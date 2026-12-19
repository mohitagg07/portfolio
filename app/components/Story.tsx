import Image from "next/image";
import Soundtrack from "./Soundtrack";

export default function Story() {
  return (
    <section id="about" className="about section" aria-labelledby="about-heading">
      <div className="wrap about-inner">
        <div className="bio">
          <h2 id="about-heading">About <em>me</em></h2>
          <p>
            I’m Mohit, a software engineer from Jammu. I studied computer science with a focus on AI and machine learning at VIT Chennai.
          </p>
          <p>
            At Relu Consultancy, I worked on lead routing and data collection. One of the trickiest parts was figuring out when two listings with different names and phone formats belonged to the same business.
          </p>
          <p>
            Away from my desk, I like heading for the hills with friends. Sometimes I take a camera along.
          </p>
          <Soundtrack />
        </div>
        <div className="memories">
          <Image src="/about/mountain-memory.jpg" alt="Two friends looking out over the hills"
            width={1430} height={2284} sizes="(max-width: 760px) 47vw, (max-width: 1360px) 23vw, 310px" />
          <Image src="/about/friends-memory.png" alt="Mohit with friends outdoors"
            width={610} height={500} sizes="(max-width: 760px) 48vw, (max-width: 1360px) 24vw, 320px" />
        </div>
      </div>
    </section>
  );
}
