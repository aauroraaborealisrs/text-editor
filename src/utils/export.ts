export function downloadFile(filename: string, content: string, type: string): void {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();

  URL.revokeObjectURL(url);
}

export function stripHtml(html: string): string {
  const temp = document.createElement('div');
  temp.innerHTML = html;
  return temp.textContent || temp.innerText || '';
}

export function fileNameFromTitle(title: string, extension: string): string {
  const cleanTitle = (title.trim() || 'document')
    .replace(/[\\/:*?"<>|]/g, '')
    .replace(/\s+/g, '_');

  return `${cleanTitle}.${extension}`;
}

export function textToHtml(text: string): string {
  const escaped = text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  const paragraphs = escaped
    .split(/\r?\n\r?\n/)
    .map((paragraph) => paragraph.replace(/\r?\n/g, '<br>'))
    .map((paragraph) => `<p>${paragraph || '<br>'}</p>`);

  return paragraphs.join('') || '<p></p>';
}