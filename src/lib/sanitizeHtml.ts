/**
 * Converts any Markdown traces in a string to clean HTML.
 * Ensures all displayed content is pure HTML with zero Markdown artifacts.
 */
export function markdownToHtml(text: string): string {
  if (!text) return '';

  // If already looks like HTML (starts with a tag), do light cleanup only
  const isHtml = /<[a-z][\s\S]*>/i.test(text);

  let html = text;

  if (!isHtml) {
    // Convert markdown headings to HTML
    html = html.replace(/^### (.+)$/gm, '<h3>$1</h3>');
    html = html.replace(/^## (.+)$/gm, '<h3>$1</h3>');
    html = html.replace(/^# (.+)$/gm, '<h3>$1</h3>');

    // Convert **bold** and __bold__ (only for non-HTML content)
    html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    html = html.replace(/__(.+?)__/g, '<strong>$1</strong>');

    // Convert *italic* and _italic_ (only for non-HTML content)
    html = html.replace(/(?<![<\w])_([^_]+?)_(?![>\w])/g, '<em>$1</em>');
    html = html.replace(/(?<![<\w])\*([^*]+?)\*(?![>\w])/g, '<em>$1</em>');

    // Convert markdown bullet lists (lines starting with - or • or *)
    html = html.replace(/^[\s]*[-•*]\s+(.+)$/gm, '<li>$1</li>');
    // Wrap consecutive <li> elements in <ul>
    html = html.replace(/((?:<li>.*<\/li>\s*)+)/g, '<ul>$1</ul>');

    // Convert numbered lists (lines starting with 1. 2. etc)
    html = html.replace(/^\d+\.\s+(.+)$/gm, '<li>$1</li>');

    // Convert double newlines to paragraph breaks
    html = html.replace(/\n\n+/g, '</p><p>');
    // Convert single newlines to <br>
    html = html.replace(/\n/g, '<br>');
    // Wrap in paragraph if not already wrapped
    if (!html.startsWith('<')) {
      html = `<p>${html}</p>`;
    }

    // Clean up any remaining markdown code backticks
    html = html.replace(/`([^`]+)`/g, '<code>$1</code>');

    // Remove any triple backtick code blocks
    html = html.replace(/```[\s\S]*?```/g, '');
  } else {
    // For HTML content: only strip stray markdown bold markers that AI may inject
    html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  }

  // Clean up empty paragraphs
  html = html.replace(/<p>\s*<\/p>/g, '');

  return html;
}
