import { CmsTemplate } from "@dblimp/cms";

import "../register";

export default function CmsTemplateStory() {
  return (
    <div data-testid="story-cms" className="p-3">
      <CmsTemplate
        name="cmsTemplate"
        view={{
          tag: "div",
          classes: "alert alert-secondary mb-0",
          content: "$props/label",
        }}
        label="CmsTemplate con view personalizada"
      >
        <p className="mt-2 mb-0">Slot de children.</p>
      </CmsTemplate>
    </div>
  );
}
