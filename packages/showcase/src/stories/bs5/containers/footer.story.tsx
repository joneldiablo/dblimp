import FooterContainer from "@dblimp/bs5/containers/footer-container";

import { ensureBs5Registered } from "../registry";

ensureBs5Registered();

export default function FooterStory() {
  return (
    <div data-testid="story-footer" className="p-3">
      <FooterContainer
        name="bs5FooterDemo"
        classes="footer bg-light py-3 border-top rounded"
        _props={{ "data-testid": "footer-box" }}
      >
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2">
          <span data-testid="footer-label">© 2026 DBLimp</span>
          <span className="small text-muted">FooterContainer · Bootstrap 5</span>
        </div>
      </FooterContainer>
    </div>
  );
}
