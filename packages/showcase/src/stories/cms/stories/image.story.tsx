import { Image } from "@dblimp/cms";

import { DEMO_IMAGE } from "../fixtures";
import "../register";

export default function ImageStory() {
  return (
    <div data-testid="story-cms" className="p-3">
      <h5>Image</h5>
      <Image
        name="demoImage"
        src={DEMO_IMAGE}
        alt="Imagen de ejemplo CMS"
        width={320}
        height={180}
        objectFit="cover"
        imageClasses="rounded border"
      />
    </div>
  );
}
