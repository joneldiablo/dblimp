import { PaginationField } from "@dblimp/bs6";

import "./_register";
import { emitUpdate, useFieldValue, ValuePreview } from "./_helpers";

export default function PaginationFieldStory() {
  const page = useFieldValue("page", 1);
  return (
    <div data-testid="story-pagination" className="p-2">
      <PaginationField
        name="page"
        total={5}
        default={1}
        message="Use arrows or the page input; nav.returnData clamps to 1..total."
        _propsControl={{ "data-testid": "pagination-input" }}
      />
      <div className="d-flex gap-2 mt-3">
        <button
          type="button"
          className="btn btn-outline-secondary btn-sm"
          data-testid="update-page"
          onClick={() => emitUpdate("page", { value: 3 })}
        >
          Go to page 3
        </button>
        <button
          type="button"
          className="btn btn-outline-secondary btn-sm"
          data-testid="update-pagination-total"
          onClick={() => emitUpdate("page", { total: 8 })}
        >
          Set total 8
        </button>
      </div>
      <ValuePreview testId="pagination-value" value={page} />
    </div>
  );
}
