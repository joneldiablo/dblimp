import { HeaderBlog } from "@dblimp/cms";

import { DEMO_IMAGE, DEMO_IMAGE_SOFT } from "../fixtures";
import "../register";

export default function HeaderBlogStory() {
  return (
    <div data-testid="story-cms" className="p-3">
      <HeaderBlog
        name="headerBlog"
        title="Cabecera del blog"
        description="Título, descripción e imagen local sin recursos externos."
        imageSrc={DEMO_IMAGE}
        backgroundImageSrc={DEMO_IMAGE_SOFT}
      />
    </div>
  );
}
