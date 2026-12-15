import PaginationFieldComp from "@dblimp/bs5/fields/pagination-field";

import { ensureBs5Registered } from "../registry";

ensureBs5Registered();

export default function PaginationStory() {
  return (
    <div data-testid="story-pagination" className="p-3">
      <PaginationFieldComp
        name="bs5PaginationDemo"
        type="number"
        total={6}
        default={1}
        message="Navega con los botones o escribe una página; se emite bs5PaginationDemo."
        _propsControl={{ "data-testid": "pagination-input" }}
      />
    </div>
  );
}
