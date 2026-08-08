// src/components/c-html/index/tsx
import parse from 'html-react-parser';
import DOMPurify from 'dompurify';
import './index.scss';

export default function RichText({html}: {html:string}) {

  const safeHtml = DOMPurify.sanitize(html);

  return (
    <div className="rich-text">
      {parse(safeHtml)}
    </div>
  );
}