import { eventHandler } from "@dblimp/core";
import { EndpointLoader } from "@dblimp/cms";

import "../register";

export const events = [
  "loading.endpointLoader",
  "done.endpointLoader",
  "error.endpointLoader",
  "reload.endpointLoader",
];

export default function EndpointLoaderStory() {
  return (
    <div data-testid="story-cms" className="p-3">
      <div className="d-flex align-items-center justify-content-between mb-2">
        <h5 className="mb-0">EndpointLoader</h5>
        <button
          type="button"
          className="btn btn-sm btn-outline-primary"
          data-testid="endpoint-reload"
          onClick={() => eventHandler.dispatch("reload.endpointLoader")}
        >
          Disparar reload
        </button>
      </div>
      <div className="border rounded p-2">
        <EndpointLoader
          name="endpointLoader"
          endpoint=""
          method="GET"
          dataPath="$data"
          loading={false}
          placeholderData={[
            { id: 1, name: "item-a", label: "Elemento A" },
            { id: 2, name: "item-b", label: "Elemento B" },
            { id: 3, name: "item-c", label: "Elemento C" },
          ]}
          template={{
            name: "$element/name",
            tag: "div",
            classes: "badge text-bg-secondary me-2",
            content: "$element/label",
          }}
        />
      </div>
    </div>
  );
}
