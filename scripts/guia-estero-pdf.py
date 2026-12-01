"""Genera la descarga A4 desde la clase pública. Requiere lxml y reportlab."""
from pathlib import Path
from xml.sax.saxutils import escape, quoteattr

from lxml import html
from reportlab import rl_config
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.platypus import PageBreak, Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle

CLASE = Path(__file__).resolve().parents[1] / "src/frontend/public/clases/agua-del-estero.html"
MARGEN = 17 * mm
ANCHO = A4[0] - 2 * MARGEN - 12  # Margen interior del marco de Platypus.
TEXTO = ParagraphStyle("texto", fontName="Helvetica", fontSize=10.5, leading=14, spaceAfter=5)
ESTILOS = {
    "h1": ParagraphStyle("titulo", parent=TEXTO, fontName="Times-Bold", fontSize=25, leading=27, spaceAfter=8),
    "h2": ParagraphStyle("seccion", parent=TEXTO, fontName="Times-Bold", fontSize=16, leading=18, spaceBefore=7),
    "h3": ParagraphStyle("paso", parent=TEXTO, fontName="Helvetica-Bold", spaceBefore=5),
    "kicker": ParagraphStyle("rotulo", parent=TEXTO, fontName="Helvetica-Bold", fontSize=9),
    "source": ParagraphStyle("fuente", parent=TEXTO, fontSize=8, leading=10),
}


def texto_en_linea(nodo):
    """Conserva los énfasis y los enlaces curriculares de la guía HTML."""
    partes = [escape(nodo.text or "")]
    for hijo in nodo:
        contenido = texto_en_linea(hijo)
        if hijo.tag == "strong":
            contenido = f"<b>{contenido}</b>"
        elif hijo.tag == "a":
            contenido = f'<a href={quoteattr(hijo.get("href"))}><u>{contenido}</u></a>'
        partes.extend((contenido, escape(hijo.tail or "")))
    return "".join(partes)


def tabla_registro(nodo):
    filas = [[Paragraph(escape(celda.text_content()), TEXTO) for celda in fila] for fila in nodo.xpath(".//tr")]
    tabla = Table(filas, colWidths=[ANCHO * f for f in (.25, .20, .20, .35)],
                  rowHeights=[13 * mm] + [18 * mm] * (len(filas) - 1))
    tabla.setStyle(TableStyle([
        ("GRID", (0, 0), (-1, -1), 0.6, colors.black),
        ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
        ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#efefef")),
    ]))
    return tabla


def generar():
    rl_config.useA85 = False
    pagina = html.parse(str(CLASE), parser=html.HTMLParser(encoding="utf-8"))
    bloques = []
    for i, articulo in enumerate(pagina.xpath("//main/article")):
        if i:
            bloques.append(PageBreak())
        for nodo in articulo:
            clase = nodo.get("class", "").strip()
            if nodo.tag == "nav" or nodo.get("id") == "estado":
                continue
            if clase == "datos":
                bloques.append(Paragraph("Equipo ____________________________ &nbsp;&nbsp; Fecha _______________", TEXTO))
            elif clase == "line":
                espacio = Table([[""]], colWidths=[ANCHO], rowHeights=[10 * mm])
                espacio.setStyle(TableStyle([("LINEBELOW", (0, 0), (-1, 0), .45, colors.grey)]))
                bloques.append(espacio)
            elif nodo.tag == "table":
                bloques.extend((tabla_registro(nodo), Spacer(1, 5)))
            elif nodo.tag in ("h1", "h2", "h3", "p"):
                estilo = ESTILOS.get(clase, ESTILOS.get(nodo.tag, TEXTO))
                bloques.append(Paragraph(texto_en_linea(nodo), estilo))
    doc = SimpleDocTemplate(str(CLASE.with_suffix(".pdf")), pagesize=A4, leftMargin=MARGEN,
                            rightMargin=MARGEN, topMargin=15 * mm, bottomMargin=15 * mm,
                            title=pagina.findtext(".//title"), author="AprendeLocal", invariant=1)
    doc.build(bloques)


if __name__ == "__main__":
    generar()
