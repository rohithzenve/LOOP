import { Link } from "react-router-dom";
import ScrollRow from "../common/ScrollRow";
import { collectionPath, getChannels } from "../../utils/movieSections";

export default function ChannelRow({ shows }) {
  const channels = getChannels(shows);

  if (channels.length === 0) {
    return null;
  }

  function renderChannelCard(channel) {
    const channelLink = collectionPath("channel-" + channel.name, "show");

    let logoOrName = (
      <span className="text-lg font-bold text-primary">{channel.name}</span>
    );

    if (channel.logo) {
      logoOrName = (
        <img
          src={channel.logo}
          alt={channel.name}
          className="h-12 object-contain"
        />
      );
    }

    return (
      <Link
        key={channel.name}
        to={channelLink}
        className="flex h-28 w-48 shrink-0 snap-start flex-col items-center justify-center gap-1 rounded-2xl border border-line bg-card px-4 text-center transition hover:-translate-y-1 hover:border-primary"
      >
        {logoOrName}
        <span className="text-xs text-muted">{channel.count} shows</span>
      </Link>
    );
  }

  return (
    <section className="py-3">
      <h2 className="mb-1 px-6 text-lg font-semibold md:px-14 md:text-xl">
        Popular TV Channels
      </h2>

      <ScrollRow itemCount={channels.length}>
        {channels.map(renderChannelCard)}
      </ScrollRow>
    </section>
  );
}
