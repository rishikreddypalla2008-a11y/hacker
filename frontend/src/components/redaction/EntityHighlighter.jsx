import React from 'react';

export const EntityHighlighter = ({ text = '', entities = [] }) => {
  if (!text) return null;
  if (!entities || entities.length === 0) {
    return <span className="whitespace-pre-wrap">{text}</span>;
  }

  const sortedEntities = [...entities].sort((a, b) => a.span[0] - b.span[0]);
  const elements = [];
  let lastIndex = 0;

  const getTypeStyle = (type) => {
    switch (type) {
      case 'PII_SSN':
      case 'CREDIT_CARD':
        return 'bg-rose-500/25 text-rose-200 border-rose-500/50';
      case 'API_KEY':
      case 'CREDENTIAL':
        return 'bg-amber-500/25 text-amber-200 border-amber-500/50';
      case 'EMAIL':
      case 'PERSON':
        return 'bg-indigo-500/25 text-indigo-200 border-indigo-500/50';
      case 'INTERNAL_ORG':
        return 'bg-teal-500/25 text-teal-200 border-teal-500/50';
      default:
        return 'bg-purple-500/25 text-purple-200 border-purple-500/50';
    }
  };

  sortedEntities.forEach((entity, idx) => {
    const [start, end] = entity.span;
    if (start > lastIndex) {
      elements.push(
        <span key={`text-${lastIndex}`} className="whitespace-pre-wrap">
          {text.slice(lastIndex, start)}
        </span>
      );
    }

    elements.push(
      <mark
        key={`entity-${idx}`}
        className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded border text-xs font-mono font-medium leading-none mx-0.5 ${getTypeStyle(
          entity.type
        )}`}
        title={`Category: ${entity.type}`}
      >
        <span>{text.slice(start, end)}</span>
        <span className="text-[9px] uppercase tracking-wider opacity-75 font-semibold">[{entity.type}]</span>
      </mark>
    );

    lastIndex = end;
  });

  if (lastIndex < text.length) {
    elements.push(
      <span key={`text-end`} className="whitespace-pre-wrap">
        {text.slice(lastIndex)}
      </span>
    );
  }

  return <div className="leading-relaxed">{elements}</div>;
};

export default EntityHighlighter;
