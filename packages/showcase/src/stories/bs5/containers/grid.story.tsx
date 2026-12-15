import GridContainer from "@dblimp/bs5/containers/grid-container";

export default function GridStory() {
  return (
    <div data-testid="story-grid" className="p-3">
      <GridContainer
        name="bs5GridDemo"
        rowClasses="row g-2"
        colClasses="col-12 col-md-4"
        _props={{ "data-testid": "grid-box" }}
      >
        <div className="p-3 border rounded bg-light" data-testid="grid-item-1">
          Columna 1
        </div>
        <div className="p-3 border rounded bg-light" data-testid="grid-item-2">
          Columna 2
        </div>
        <div className="p-3 border rounded bg-light" data-testid="grid-item-3">
          Columna 3
        </div>
      </GridContainer>
    </div>
  );
}
