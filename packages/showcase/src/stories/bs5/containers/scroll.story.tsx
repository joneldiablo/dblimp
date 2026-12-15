import ScrollContainer from "@dblimp/bs5/containers/scroll-container";

export default function ScrollStory() {
  return (
    <div data-testid="story-scroll" className="p-3">
      <ScrollContainer
        name="bs5ScrollDemo"
        classes="overflow-auto border rounded p-2 bg-light"
        style={{ maxHeight: "140px" }}
        _props={{ "data-testid": "scroll-box" }}
      >
        <ul className="list-group list-group-flush" data-testid="scroll-list">
          {Array.from({ length: 12 }, (_, index) => (
            <li
              key={index}
              className="list-group-item"
              data-testid={`scroll-item-${index + 1}`}
            >
              Elemento desplazable {index + 1}
            </li>
          ))}
        </ul>
      </ScrollContainer>
    </div>
  );
}
