import { ArrowUpRight } from "lucide-react";
import { getChannel } from "../utils/youtube";
import Playlist from "./Playlist";

export default async function YouTube() {
  const { videos, channel, subscriberCount } = await getChannel();

  return (
    <section id="youtube" className="section wrap" aria-labelledby="videos-heading">
      <div className="section-heading" id="video">
        <div>
          <p className="eyebrow">03 / Off the clock</p>
          <h2 id="videos-heading">On <em>YouTube</em></h2>
        </div>
        <a className="text-link" href={channel.url} target="_blank" rel="noopener noreferrer">
          {channel.name} <ArrowUpRight size={17} aria-hidden="true" />
        </a>
      </div>
      {videos.length > 0 ? (
        <Playlist videos={videos} />
      ) : (
        <p>My channel has clips from life in Jammu, trips with friends and my convocation at VIT Chennai.</p>
      )}
      {subscriberCount && Number(subscriberCount) >= 1000 && (
        <p className="subscribers">{Number(subscriberCount).toLocaleString("en-IN")} subscribers</p>
      )}
    </section>
  );
}
