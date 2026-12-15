import YoutubeVideo from "@dblimp/youtube";

export const events = ["youtubeVideo"];

export default function YoutubeVideoStory() {
  return (
    <div data-testid="story-youtube" className="p-3">
      <h5>YoutubeVideo</h5>
      <p className="text-body-secondary small">
        El contenedor y el reproductor se montan localmente; el iframe de
        YouTube requiere red solo para reproducir.
      </p>
      <div className="border rounded p-2" style={{ maxWidth: 520 }}>
        <YoutubeVideo
          name="youtubeVideo"
          videoId="dQw4w9WgXcQ"
          ratio={9 / 16}
          title="Video de ejemplo"
          loading="lazy"
          youtubeOpts={{ rel: 0, modestbranding: 1 }}
        />
      </div>
    </div>
  );
}
