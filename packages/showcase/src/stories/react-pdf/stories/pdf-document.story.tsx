import { PDFViewer } from "@react-pdf/renderer";

import { PdfDocument } from "@dblimp/react-pdf";

const pdfContent = [
  {
    component: "PdfView",
    style: { flexDirection: "column", gap: 8 },
    content: [
      {
        component: "PdfText",
        style: { fontSize: 22, fontWeight: "bold", color: "#0d6efd" },
        content: "DBLimp PDF Demo",
      },
      {
        component: "PdfText",
        style: { fontSize: 12, color: "#333333" },
        content:
          "Documento de ejemplo generado desde pdfContent con PdfDocument, PdfView y PdfText.",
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
          content: "PdfView anidado con PdfText y estilos serializados.",
        },
      },
    ],
  },
];

export default function PdfDocumentStory() {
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
            name="demoPdf"
            title="DBLimp PDF Demo"
            author="DBLimp"
            pdfContent={pdfContent}
          />
        </PDFViewer>
      </div>
    </div>
  );
}
