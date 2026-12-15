import { Image } from "@dblimp/core";

import { StoryFrame, registerCore } from "../shared";

registerCore();

const svgA = encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#2563eb"/><stop offset="1" stop-color="#0ea5e9"/>
    </linearGradient></defs>
    <rect width="640" height="360" fill="url(#g)"/>
    <circle cx="120" cy="100" r="54" fill="rgba(255,255,255,.35)"/>
    <text x="320" y="195" text-anchor="middle" fill="#fff" font-family="sans-serif" font-size="34">Imagen local (SVG)</text>
  </svg>`
);

const svgSmall = encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="180">
    <rect width="320" height="180" fill="#dbeafe"/>
    <text x="160" y="98" text-anchor="middle" fill="#1d4ed8" font-family="sans-serif" font-size="26">Small source</text>
  </svg>`
);

const dataUri = `data:image/svg+xml,${svgA}`;
const smallUri = `data:image/svg+xml,${svgSmall}`;

export default function ImageStory() {
  return (
    <StoryFrame
      testId="story-media-image"
      title="Image"
      description="Imagen responsive con <picture>, src string u objeto de sources por min-width, objectFit/objectPosition y figcaption."
    >
      <div className="row g-3">
        <div className="col-12 col-md-6">
          <Image
            name="image-demo"
            src={dataUri}
            alt="Placeholder SVG con gradiente azul"
            width={360}
            height={200}
            objectFit="cover"
            imageClasses="rounded border"
            style={{ maxWidth: 360, margin: 0 }}
            contentProps={{ "data-testid": "image-caption" }}
            classes="m-0"
            _props={{ "data-testid": "image-root" }}
          >
            Figcaption: imagen local sin red
          </Image>
        </div>
        <div className="col-12 col-md-6">
          <Image
            name="image-sources-demo"
            src={{ default: smallUri, "640": dataUri }}
            alt="Imagen con object-fit contain"
            width={320}
            height={160}
            objectFit="contain"
            imageClasses="rounded border bg-light"
            contentProps={{ "data-testid": "image-sources-caption" }}
            _props={{ "data-testid": "image-sources-root" }}
          >
            sources: default + min-width 640px
          </Image>
        </div>
      </div>
    </StoryFrame>
  );
}
