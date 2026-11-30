import fitz, json, os

# Resolve the absolute path to the portfolio PDF (located at the project root)
pdf_path = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', 'portfolio.pdf'))
if not os.path.exists(pdf_path):
    raise FileNotFoundError(f'PDF not found at {pdf_path}')

doc = fitz.open(pdf_path)
pages = []
for i in range(len(doc)):
    page = doc.load_page(i)
    text = page.get_text()
    pages.append({'page': i + 1, 'text': text})

# Write extracted text to a JSON file for later use
output_path = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'data', 'portfolioText.json'))
with open(output_path, 'w', encoding='utf-8') as f:
    json.dump(pages, f, ensure_ascii=False, indent=2)
print(f'Extracted {len(pages)} pages to {output_path}')