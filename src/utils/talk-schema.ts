import type { CollectionEntry } from "astro:content";
import { personId } from "./schema";

type Talk = CollectionEntry<"talks">;

const typeLabels: Record<Talk["data"]["type"], string> = {
  conferencia: "Charla",
  podcast: "Podcast",
  artículo: "Artículo",
  meetup: "Meetup",
  curso: "Curso",
  social: "Participación",
};

export function talkPageDescription(talk: Talk) {
  const { title, type, event, date, description } = talk.data;
  return (
    description ??
    `${typeLabels[type]} "${title}" de Jorge Baumann (@baumannzone) en ${event} (${date.getFullYear()}).`
  );
}

function youtubeId(url: string) {
  const { hostname, pathname, searchParams } = new URL(url);
  const host = hostname.replace(/^www\./, "");
  let id: string | null | undefined = null;
  if (host === "youtu.be") id = pathname.slice(1);
  else if (host === "youtube.com") {
    id =
      pathname === "/watch"
        ? searchParams.get("v")
        : pathname.match(/^\/(?:live|embed|shorts)\/([\w-]+)/)?.[1];
  }
  return id && /^[\w-]{11}$/.test(id) ? id : null;
}

function isSlides({ title, url }: { title: string; url: string }) {
  const { hostname, pathname } = new URL(url);
  return (
    hostname === "slides.com" ||
    pathname.endsWith(".pdf") ||
    /slides/i.test(title)
  );
}

// Recordings and slides listed in the talk's links, so the entity points to them.
function talkSubjects(talk: Talk) {
  const { title, event, links = [] } = talk.data;
  const videoIds = new Set<string>();
  const subjects: Record<string, unknown>[] = [];

  for (const link of links) {
    const videoId = youtubeId(link.url);
    if (videoId) {
      // Google requires uploadDate, so a video without it is left out
      if (!link.uploadDate || videoIds.has(videoId)) continue;
      videoIds.add(videoId);
      subjects.push({
        "@type": "VideoObject",
        // The event keeps the name unique when a talk is given twice
        name: `${title} · ${event} (vídeo)`,
        description: talkPageDescription(talk),
        uploadDate: link.uploadDate,
        url: `https://www.youtube.com/watch?v=${videoId}`,
        embedUrl: `https://www.youtube.com/embed/${videoId}`,
        thumbnailUrl: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
        inLanguage: "es",
      });
    } else if (isSlides(link)) {
      subjects.push({
        "@type": "PresentationDigitalDocument",
        name: `${title} (slides)`,
        url: link.url,
        inLanguage: "es",
      });
    }
  }
  return subjects;
}

// The Meetup event page describes the same event, so it is a sameAs.
function talkSameAs(talk: Talk) {
  return (talk.data.links ?? [])
    .map(({ url }) => url)
    .filter((url) => new URL(url).hostname.endsWith("meetup.com"));
}

export function talkMainEntity(talk: Talk, site: URL | undefined) {
  const { title, type, event, date } = talk.data;
  const talkUrl = new URL(`/talks/${talk.id}/`, site).href;
  const day = date.toISOString().slice(0, 10);
  const performer = { "@id": personId(site) };
  const subjects = talkSubjects(talk);
  const sameAs = talkSameAs(talk);
  const entity = {
    "@id": `${talkUrl}#main`,
    name: title,
    url: talkUrl,
    inLanguage: "es",
    description: talkPageDescription(talk),
    ...(subjects.length > 0 && { subjectOf: subjects }),
    ...(sameAs.length > 0 && { sameAs }),
  };

  if (type === "conferencia" || type === "meetup" || type === "social") {
    return {
      "@type": "Event",
      ...entity,
      startDate: day,
      endDate: day,
      eventStatus: "https://schema.org/EventScheduled",
      location: { "@type": "Place", name: event },
      performer,
    };
  }

  if (type === "podcast") {
    return {
      "@type": "PodcastEpisode",
      ...entity,
      datePublished: day,
      partOfSeries: { "@type": "PodcastSeries", name: event },
      actor: performer,
    };
  }

  if (type === "artículo") {
    return {
      "@type": "Article",
      ...entity,
      headline: title,
      datePublished: day,
      author: performer,
      publisher: { "@type": "Organization", name: event },
    };
  }

  return {
    "@type": "Course",
    ...entity,
    provider: { "@type": "Organization", name: event },
    instructor: performer,
  };
}
