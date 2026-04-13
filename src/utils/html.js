import DOMPurify from 'dompurify';

const sanitizeHtml = (content) => DOMPurify.sanitize(content);

const stripHtml = (content) => DOMPurify.sanitize(content, { ALLOWED_TAGS: [] }).replace(/\s+/g, ' ').trim();

const truncateText = (text, maxLength = 120) => {
  if (text.length <= maxLength) {
    return text;
  }

  return `${text.slice(0, maxLength)}...`;
};

export { sanitizeHtml, stripHtml, truncateText };
