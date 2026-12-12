'use client';

import React from "react";
import Link from 'next/link';
import Image from "next/image.js";
import CodeBlock from "./CodeBlock.jsx";

interface LessonBlock {
  type:
    | "heading"
    | "paragraph"
    | "list"
    | "link"
    | "callout"
    | "note"
    | "code"
    | "table"
    | "lessonImg";

  level?: number;
  content?: string;
  style?: "bullet" | "number";
  items?: string[];
  text?: string;
  url?: string;
  language?: string;
  table?: string;
  headers?: string[];
  rows?: string[][];
  imageUrl?: string;
  imageAlt?: string;
  imageCaption?: string;
}

interface LessonContentJSON {
  title?: string;
  duration?: string;
  level?: string;
  id?: number;
  blocks: LessonBlock[];
}

const formatLessonText = (text?: string): React.ReactNode => {
  if (!text) return '';

  // Normalize **`code`** or `**code**` into clean `code`
  const normalized = text
    .replace(/\*\*`([^`]+)`\*\*/g, '`$1`')
    .replace(/`\*\*([^*]+)\*\*`/g, '`$1`');

  // Split text by **bold**, *italic*, or `code`
  const parts = normalized.split(/(\*\*.*?\*\*|\*[^\s*][^*]*?\*|`[^`]+`)/g);

  return parts.map((part, index) => {
    // Handle **bold**
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={index} className="font-semibold text-white group-hover:text-lime-400 group-active:text-lime-400">
          {part.slice(2, -2)}
        </strong>
      );
    }

    // Handle *italic*
    if (part.startsWith('*') && part.endsWith('*') && !part.startsWith('**') && part.length > 2) {
      return (
        <em key={index} className="italic text-gray-200">
          {part.slice(1, -1)}
        </em>
      );
    }

    // Handle `inline code` with background 
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code
          key={index}
          className="break-words not-italic px-2 py-0.5 mx-0 rounded-md bg-zinc-900/90 border border-white/10 group-hover:text-lime-400 group-active:text-lime-400 text-gray-100 font-mono text-[0.95em]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }

    return part;
  });
};

export default function LessonContent({ content }: { content: Record<string, unknown> }) {
  if (!content || typeof content !== "object") {
    console.warn("LessonContent: Invalid content format →", content);
    return (
      <div className="text-red-400 bg-zinc-900/60 p-3 rounded-xl border border-red-600/30 mx-4">
        ⚠️ Invalid or missing content object.
      </div>
    );
  }

  let json: LessonContentJSON | null = null;

  try {
    json =
      typeof content === "string"
        ? (JSON.parse(content) as LessonContentJSON)
        : (content as unknown as LessonContentJSON);
  } catch (error) {
    console.error("LessonContent: JSON parse failed →", error);
    return (
      <div className="text-red-400 bg-zinc-900/60 p-3 rounded-xl border border-red-600/30 mx-4">
        ⚠️ Could not parse content_JSON — invalid JSON structure.
      </div>
    );
  }

  if (!json?.blocks || !Array.isArray(json.blocks)) {
    console.warn("LessonContent: No blocks found →", json);
    return (
      <div className="text-yellow-400 bg-zinc-900/60 p-3 rounded-xl border border-yellow-500/30 mx-4">
        ⚠️ No content blocks to display.
      </div>
    );
  }

  return (
    <article className="max-w-4xl xl:max-w-5xl mx-auto space-y-6 sm:space-y-6 px-4 sm:px-6 text-gray-300 leading-relaxed">
      {json.title && (
  <header className="mb-12 text-center mx-auto max-w-4xl">    
    <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2 leading-tight">
      <span className="text-white bg-zinc-800/50 px-3 py-1 rounded-full inline-block mr-4 text-xl align-middle border border-zinc-800/80">
        {json.id}
      </span>
      <span className="align-middle">{json.title}</span>
    </h1>

    {json.duration && (
      <div className="flex justify-center gap-4 my-4 mb-6">
        <span className="text-xs bg-lime-400/10 text-lime-400 px-3 py-1 rounded-full border border-lime-400/20">
          {json.level}
        </span>
        <span className="text-xs bg-pink-400/10 text-pink-400 px-3 py-1 rounded-full border border-pink-400/20">
          {json.duration}
        </span>
      </div>
    )}

    {/* Decorative line */}
    {/* <div className="w-24 h-0.5 bg-gradient-to-r from-lime-400 to-pink-400 rounded-full mx-auto mt-4" /> */}
  </header>
)}

      {json.blocks.map((block, index) => {
        try {
          switch (block.type) {
            case "heading": {
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              const HeadingTag = `h${block.level ?? 2}` as any;
              return (
                <HeadingTag
                  key={index}
                  id={`heading-${index}`} // for sidebar scroll
                  className="scroll-mt-24 text-lg sm:text-2xl text-white border-l-4 border-lime-400 pl-3 rounded-sm leading-tight"
                >
                  {formatLessonText(block.content)}
                </HeadingTag>
              );
            }

            case "paragraph":
              return (
                <p key={index} className="text-sm sm:text-base text-gray-300 leading-relaxed">
                  {formatLessonText(block.content)}
                </p>
              );

            case "list":
              return (
                <ul
                  key={index}
                  className={`${
                    block.style === "number" ? "list-decimal" : "list-disc"
                  } list-outside ml-4 sm:ml-6 space-y-2 text-gray-300/90 text-sm sm:text-base`}
                >
                  {block.items?.map((item, i) => (
                    <li
                      key={i}
                      className="group hover:text-lime-400 active:text-lime-400 transition-colors duration-200 leading-relaxed"
                    >
                      {formatLessonText(item)}
                    </li>
                  ))}
                </ul>
              );

            case "code":
              return <CodeBlock key={index} block={block} />;

              case "table":
                return (
                  <div key={index} className="overflow-x-auto my-10 transition-transform duration-300 hover:scale-[1.01]">
                    <table className="w-full border-collapse backdrop-blur-md bg-zinc-900/40 border border-white/70 rounded-xl shadow-lg overflow-hidden">
                      <thead className="bg-zinc-700/30">
                        <tr>
                          {block.headers?.map((header, i) => (
                            <th
                              key={i}
                              className="px-4 py-3 text-left text-sm sm:text-base text-white/90 border-b border-white/30"
                            >
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {block.rows?.map((row, ri) => (
                          <tr
                            key={ri}
                            className="hover:bg-white/10 active:bg-white/10 dark:hover:bg-zinc-700/20 transition-colors"
                          >
                            {row.map((cell, ci) => (
                              <td
                                key={ci}
                                className="px-4 py-3 text-white/80 text-xs sm:text-base border-b border-white/10"
                              >
                                {formatLessonText(cell)}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                );
              
            case "link":
              return (
                <p key={index} className="text-center">
                  <Link
                    href={block.url || "#"}
                    aria-label={block.text}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-2 text-lime-400 hover:text-white active:text-white underline underline-offset-2 transition-colors text-sm"
                  >
                    {block.text || "Learn more"}
                  </Link>
                </p>
              );

            case "callout":
              case "note":
              return (
                <div
                  key={index}
                  className="p-3 sm:p-4 border border-pink-500/20 bg-zinc-900/50 rounded-xl text-gray-300/90 italic backdrop-blur-sm shadow-lg text-sm"
                >
                  💡 {formatLessonText(block.content)}
                </div>
              );

              case 'lessonImg':
                if (!block.imageUrl) return null;
                return (
                  <div
                    key={index}
                    // initial={{ opacity: 0, y: 30 }}
                    // animate={{ opacity: 1, y: 0 }}
                    // transition={{ duration: 0.6 }}
                    className="my-12 mx-auto relative w-full max-w-full group overflow-hidden rounded-2xl select-none"
                  >
                    <Image
                      src={block.imageUrl}
                      alt={block.imageAlt || 'First Look'}
                      width={800}
                      height={500}
                      className="w-full object-cover brightness-90 group-hover:brightness-100 transition-all duration-500"
                      sizes="100vw"
                      priority={index < 3}   // prioritize first few images
                    />

                    <p className="absolute bottom-0 sm:bottom-3 left-0 sm:left-3 right-4 w-fit text-gray-50/50 group-hover:opacity-0 group-active:opacity-0 bg-black/15 backdrop-blur-sm md:backdrop-blur-md rounded-lg px-2 py-1 text-xs">
                      {block.imageCaption || 'First Look'}
                    </p>
                  </div>
                );

            default:
              // console.warn("LessonContent: Unrecognized block type →", block);
              return null;
          }
        } catch (err) {
          console.error("LessonContent: Error rendering block →", block, err);
          return (
            <div
              key={index}
              className="text-red-400 bg-zinc-900/60 p-2 rounded-md text-xs sm:text-sm border border-red-600/20 mx-4"
            >
              ⚠️ Error rendering block #{index + 1}
            </div>
          );
        }
      })}
    </article>
  );
}
