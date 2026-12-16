import type { StoryDescriptor } from "../../types";

export default [
  {
    id: "react-pdf/components/pdf-document",
    package: "react-pdf",
    folder: "Components",
    title: "PdfDocument / PdfView / PdfText",
    description: "Documento PDF generado desde schema y mostrado en PDFViewer.",
    tags: ["pdf", "document"],
    load: () => import("./stories/pdf-document.story"),
  },
] satisfies StoryDescriptor[];
