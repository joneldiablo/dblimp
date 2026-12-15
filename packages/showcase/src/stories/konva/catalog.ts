import type { StoryDescriptor } from "../../types";

export default [
  {
    id: "konva/components/trapezoid",
    package: "konva",
    folder: "Components",
    title: "Trapezoid",
    description: "Parametric trapezoid with form controls and Konva canvas.",
    tags: ["canvas", "konva", "form"],
    load: () => import("./stories/trapezoid.story"),
  },
  {
    id: "konva/components/rect-konva",
    package: "konva",
    folder: "Components",
    title: "RectKonva / CircleKonva",
    description: "Rect, Circle and Text inside a Konva Stage and Layer.",
    tags: ["canvas", "konva", "shapes"],
    load: () => import("./stories/rect-konva.story"),
  },
  {
    id: "konva/examples/basic-shapes",
    package: "konva",
    folder: "Konva Examples",
    title: "Basic Shapes",
    description:
      "Official Konva shape gallery: Rect, Circle, Ellipse, Wedge, Star, Ring, Arc, RegularPolygon, Line, Arrow, Path, Text, TextPath, Label/Tag and Group.",
    tags: ["canvas", "konva", "shapes", "gallery"],
    load: () => import("./stories/basic-shapes.story"),
  },
  {
    id: "konva/examples/draggable",
    package: "konva",
    folder: "Konva Examples",
    title: "Draggable Shapes (Drag & Drop)",
    description:
      "Draggable shapes with dragBoundFunc stage constraints, snap grid and drag events.",
    tags: ["canvas", "konva", "drag", "events"],
    load: () => import("./stories/draggable.story"),
  },
  {
    id: "konva/examples/transformer",
    package: "konva",
    folder: "Konva Examples",
    title: "Transformer (select / resize / rotate)",
    description:
      "Select a shape and attach the Konva Transformer to resize and rotate it with snapping guides.",
    tags: ["canvas", "konva", "transformer", "interactive"],
    load: () => import("./stories/transformer.story"),
  },
  {
    id: "konva/examples/free-drawing",
    package: "konva",
    folder: "Konva Examples",
    title: "Free Drawing",
    description:
      "Pointer drawing on a Konva Layer with smoothed Line strokes, brush size/color, tension and clear action.",
    tags: ["canvas", "konva", "drawing", "pointer"],
    load: () => import("./stories/free-drawing.story"),
  },
  {
    id: "konva/examples/gradients-shadows",
    package: "konva",
    folder: "Konva Examples",
    title: "Gradients, Shadows & Blend Modes",
    description:
      "Linear/radial gradient fills, shadow properties and globalCompositeOperation blend modes.",
    tags: ["canvas", "konva", "gradients", "styles"],
    load: () => import("./stories/gradients-shadows.story"),
  },
  {
    id: "konva/examples/animation",
    package: "konva",
    folder: "Konva Examples",
    title: "Animation (Konva.Animation)",
    description:
      "Konva.Animation loop on a Layer with an orbiting planet, satellite and pulsing star.",
    tags: ["canvas", "konva", "animation"],
    load: () => import("./stories/animation.story"),
  },
  {
    id: "konva/examples/text-labels",
    package: "konva",
    folder: "Konva Examples",
    title: "Text, TextPath & Label",
    description:
      "Text wrapping/alignment/font styles, TextPath along an SVG path and Label + Tag callouts.",
    tags: ["canvas", "konva", "text", "typography"],
    load: () => import("./stories/text-labels.story"),
  },
  {
    id: "konva/examples/custom-shape",
    package: "konva",
    folder: "Konva Examples",
    title: "Custom Shape (sceneFunc)",
    description:
      "ShapeKonva with custom sceneFunc/hitFunc paths: diamond, bowtie and badge variants.",
    tags: ["canvas", "konva", "custom-shape"],
    load: () => import("./stories/custom-shape.story"),
  },
] satisfies StoryDescriptor[];
