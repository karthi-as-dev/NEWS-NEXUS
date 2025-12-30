import React from 'react';
import { ChatMessage, GroundingChunk } from '../types';
import { ExternalLink } from 'lucide-react';

interface ChatMessageProps {
  message: ChatMessage;
}

const ChatMessageComponent: React.FC<ChatMessageProps> = ({ message }) => {
  const isUser = message.role === 'user';

  const parseContent = (content: string) => {
    // Basic Markdown link parsing: [text](url)
    const linkRegex = /\[(.*?)\]\((.*?)\)/g;
    const parts: React.ReactNode[] = [];
    let lastIndex = 0;

    content.replace(linkRegex, (match, text, url, offset) => {
      if (offset > lastIndex) {
        parts.push(content.substring(lastIndex, offset));
      }
      parts.push(
        <a 
          key={offset} 
          href={url} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="text-nexus-blue hover:text-nexus-blue-dark underline inline-flex items-center gap-1"
        >
          {text}
          <ExternalLink size={12} />
        </a>
      );
      lastIndex = offset + match.length;
      return match;
    });

    if (lastIndex < content.length) {
      parts.push(content.substring(lastIndex));
    }
    return parts;
  };

  const renderGroundingChunks = (chunks: GroundingChunk[]) => {
    const uniqueUris = new Set<string>();
    const links: React.ReactNode[] = [];

    chunks.forEach((chunk, index) => {
      const uri = chunk.web?.uri || chunk.maps?.uri;
      const title = chunk.web?.title || chunk.maps?.title;

      if (uri && !uniqueUris.has(uri)) {
        uniqueUris.add(uri);
        links.push(
          <li key={`link-${index}`} className="truncate">
            <a 
              href={uri} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-nexus-blue hover:text-nexus-blue-dark text-sm inline-flex items-center gap-1 hover:underline"
            >
              <ExternalLink size={12} />
              {title || new URL(uri).hostname}
            </a>
          </li>
        );
      }
      if (chunk.placeAnswerSources?.reviewSnippets) {
        chunk.placeAnswerSources.reviewSnippets.forEach((review, reviewIndex) => {
          if (review.uri && !uniqueUris.has(review.uri)) {
            uniqueUris.add(review.uri);
            links.push(
              <li key={`review-${index}-${reviewIndex}`} className="truncate">
                <a 
                  href={review.uri} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-nexus-blue hover:text-nexus-blue-dark text-sm inline-flex items-center gap-1 hover:underline"
                >
                  <ExternalLink size={12} />
                  {review.title || new URL(review.uri).hostname}
                </a>
              </li>
            );
          }
        });
      }
    });

    return links.length > 0 ? (
      <div className="mt-3 p-3 bg-nexus-light-bg dark:bg-nexus-dark-card rounded-lg border border-nexus-light-border dark:border-nexus-dark-border">
        <p className="font-semibold text-xs text-nexus-light-muted dark:text-nexus-muted mb-2 uppercase tracking-wide">Sources:</p>
        <ul className="space-y-1">
          {links}
        </ul>
      </div>
    ) : null;
  };

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-4`}>
      <div className={`max-w-[80%] p-4 rounded-2xl shadow-sm ${
        isUser 
          ? 'bg-nexus-blue text-white rounded-br-md' 
          : 'bg-white dark:bg-nexus-dark-card text-nexus-light-text dark:text-white border border-nexus-light-border dark:border-nexus-dark-border rounded-bl-md'
      }`}>
        <div className="whitespace-pre-wrap text-sm leading-relaxed">
          {parseContent(message.content)}
        </div>
        {message.groundingChunks && renderGroundingChunks(message.groundingChunks)}
      </div>
    </div>
  );
};

export default ChatMessageComponent;