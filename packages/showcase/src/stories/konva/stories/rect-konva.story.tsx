import { konvaComponents } from "@dblimp/konva";

const { StageKonva, LayerKonva, RectKonva, CircleKonva, TextKonva } =
  konvaComponents;

export default function RectKonvaStory() {
  return (
    <div data-testid="story-konva" className="p-3">
      <h5>RectKonva / CircleKonva</h5>
      <div className="border rounded p-2" style={{ display: "inline-block" }}>
        <StageKonva width={360} height={200}>
          <LayerKonva>
            <RectKonva
              x={24}
              y={30}
              width={170}
              height={110}
              fill="#0d6efd"
              cornerRadius={12}
            />
            <CircleKonva x={270} y={90} radius={52} fill="#198754" />
            <TextKonva
              x={24}
              y={160}
              text="Formas Konva en Stage/Layer"
              fontSize={16}
              fill="#0d6efd"
            />
          </LayerKonva>
        </StageKonva>
      </div>
    </div>
  );
}
