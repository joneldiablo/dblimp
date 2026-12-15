import { PDFViewer } from "@react-pdf/renderer";

import { PdfDocument } from "@dblimp/react-pdf";

import type { StoryAttribute } from "../../../types";

const DEFAULT_TEXT =
  "Documento de ejemplo generado desde pdfContent con PdfDocument, PdfView y PdfText.";
const DEFAULT_NOTE =
  "PdfView anidado con PdfText y estilos serializados.";

export const attributes: StoryAttribute[] = [
  {
    name: "title",
    label: "Título",
    type: "string",
    default: "DBLimp PDF Demo",
    group: "Documento",
  },
  {
    name: "author",
    label: "Autor",
    type: "string",
    default: "DBLimp",
    group: "Documento",
  },
  {
    name: "text",
    label: "Texto principal",
    type: "textarea",
    default: DEFAULT_TEXT,
    group: "Contenido",
  },
  {
    name: "note",
    label: "Nota anidada",
    type: "textarea",
    default: DEFAULT_NOTE,
    group: "Contenido",
  },
  {
    name: "color",
    label: "Color del título",
    type: "color",
    default: "#0d6efd",
    group: "Estilos",
  },
  {
    name: "fontSize",
    label: "Tamaño del título",
    type: "number",
    default: 22,
    min: 8,
    max: 72,
    group: "Estilos",
  },
  {
    name: "size",
    label: "Tamaño de página",
    type: "select",
    default: "A4",
    options: [
      { label: "A4", value: "A4" },
      { label: "Letter", value: "Letter" },
      { label: "Legal", value: "Legal" },
    ],
    group: "Documento",
  },
  {
    name: "orientation",
    label: "Orientación",
    type: "select",
    default: "portrait",
    options: [
      { label: "Portrait", value: "portrait" },
      { label: "Landscape", value: "landscape" },
    ],
    group: "Documento",
  },
];

export default function PdfDocumentStory(props: Record<string, any> = {}) {
  const {
    title = "DBLimp PDF Demo",
    author = "DBLimp",
    text = DEFAULT_TEXT,
    note = DEFAULT_NOTE,
    color = "#0d6efd",
    fontSize = 22,
    size = "A4",
    orientation = "portrait",
  } = props;
  const pdfContent = [
    {
      component: "PdfView",
      style: { flexDirection: "column", gap: 8 },
      content: [
        {
          component: "PdfText",
          style: { fontSize, fontWeight: "bold", color },
          content: title,
        },
        {
          component: "PdfText",
          style: { fontSize: 12, color: "#333333" },
          content: text,
        },
        {
          component: "PdfView",
          style: {
            marginTop: 12,
            padding: 10,
            backgroundColor: "#eef2ff",
            borderRadius: 4,
          },
          content: {
            component: "PdfText",
            style: { fontSize: 11 },
            content: note,
          },
        },
      ],
    },
  ];

  return (
    <div data-testid="story-react-pdf" className="p-3">
      <h5>PdfDocument</h5>
      <p className="text-body-secondary small">
        Render en vivo con <code>PDFViewer</code>; si el visor no aplica en el
        entorno, el schema sigue siendo válido para generar blobs.
      </p>
      <div
        className="border rounded"
        data-testid="pdf-viewer"
        style={{ width: "100%", maxWidth: 560, height: 420 }}
      >
        <PDFViewer width="100%" height="100%" showToolbar={false}>
          <PdfDocument
            key={JSON.stringify([pdfContent, size, orientation])}
            name="demoPdf"
            title={title}
            author={author}
            size={size}
            orientation={orientation as "portrait" | "landscape"}
            pdfContent={pdfContent}
          />
        </PDFViewer>
      </div>
    </div>
  );
}
