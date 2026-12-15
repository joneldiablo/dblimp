import { BlogPost } from "@dblimp/cms";

import { DEMO_IMAGE, DEMO_IMAGE_ALT } from "../fixtures";
import "../register";

export default function BlogPostStory() {
  return (
    <div data-testid="story-cms" className="p-3">
      <BlogPost
        name="blogPost"
        title="BlogPost título"
        resume="Resumen generado con props estáticas y una galería local en data URI."
        image={DEMO_IMAGE}
        imageSrc={DEMO_IMAGE}
        backgroundImageSrc={DEMO_IMAGE_ALT}
        color="primary"
        gallery={[DEMO_IMAGE, DEMO_IMAGE_ALT]}
      >
        <p className="mb-0">
          Contenido inyectado como children dentro del artículo.
        </p>
      </BlogPost>
    </div>
  );
}
