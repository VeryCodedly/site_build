'use client';

import { motion as Motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLongArrowRight, faCalendar, faUser, faPencil, faCopy, faCode } from '@fortawesome/free-solid-svg-icons';
import { faFacebook, faLinkedinIn, faTwitter, faWhatsapp, faDiscord } from '@fortawesome/free-brands-svg-icons';
import CodeBlock from '@/app/learn/components/CodeBlock';
import { Post } from '@/types/post';
// import { useEffect } from 'react';
// import Head from 'next/head';

export interface BlogBlock {
  type: 'heading' | 'paragraph' | 'list' | 'link' | 'callout' | 'code' | 'reviewImg' | 'table';
  level?: number;
  content?: string;
  style?: 'bullet' | 'number';
  items?: string[];
  text?: string;
  url?: string;
  language?: string;
  imageUrl?: string;
  imageAlt?: string;
  imageCaption?: string;
  table?: string;
  headers?: string[];
  rows?: string[][];
}

interface BlogContentJSON {
  title?: string;
  blocks: BlogBlock[];
  image_prompt?: string;
}

interface PostContentProps {
  post: Post;
  contentJson: BlogContentJSON | null;
}

const formatPostText = (text?: string): string => {
  if (!text) return '';
  return text
    .replace(/\*\*`([^`]+)`\*\*/g, '$1')                 // 1. Strips **`code`** -> code
    .replace(/`\*\*([^*]+)\*\*`/g, '$1')                 // 2. Strips `**code**` -> code
    .replace(/\*\*(.*?)\*\*/g, '$1')                     // 3. Strips **bold** -> bold
    .replace(/(?<!\*)\*([^\s*][^*]*?)\*(?!\*)/g, '$1')   // 4. Strips *italic* -> italic (ignore math like 5 * 5)
    .replace(/`([^`]+)`/g, '$1');                        // 5. Strips `code` -> code
};

export default function PostContent({ post, contentJson }: PostContentProps) {

  return (
    <>
      {/* Featured Image */}
      <div
        // initial={{ opacity: 0, y: 20 }}
        // animate={{ opacity: 1, y: 0 }}
        // transition={{ duration: 0.5 }}
        className="relative w-full group mb-6 sm:mb-8 overflow-hidden rounded-2xl select-none"
      >
        <Image
          src={post.image || '/blog-post-image.png'}
          alt={post.alt || 'Featured image'}
          width={1200}
          height={600}
          // fetchPriority="high"
          className="w-full h-[252px] sm:h-[72vh] lg:h-[74vh] object-cover rounded-2xl brightness-65 hover:brightness-90 active:brightness-90 transition-all duration-500"
          priority
          quality={90}
          // loading="eager"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 92vw, 1200px"
        />
        <p className="absolute bottom-0 sm:bottom-3 left-0 sm:left-3 right-4 w-fit text-gray-50/50 group-hover:opacity-0 group-active:opacity-0 bg-black/15 backdrop-blur-sm md:backdrop-blur-md rounded-lg px-2 py-1.5 text-xs md:text-sm">
          {post.caption || 'Featured Image'}
        </p>
      </div>

      {/* Post Header */}
      <div
        // initial={{ opacity: 0, y: 20 }}
        // animate={{ opacity: 1, y: 0 }}
        // transition={{ duration: 0.5 }}
        className="mb-6 sm:mb-8"
      >
        {/* <span className="bg-gray-400/10 text-gray-400 px-2 py-1 rounded-full font-medium gap-1 flex items-center">
            <FontAwesomeIcon icon={faUser} className="text-rose-400" />
            {post.author || 'Anonymous'}
          </span> */}
        <div className="flex flex-wrap items-center gap-3.5 sm:gap-4 mb-4 text-sm text-gray-400">
          <span className="bg-gray-400/10 text-gray-400 select-none px-2.5 py-1 rounded-full font-medium flex items-center gap-2 group">
            <span className="relative inline-block w-4 h-4">
              {/* Default icon - User */}
              <FontAwesomeIcon
                icon={faUser}
                className="text-pink-400/90 text-sm absolute inset-0 transition-all duration-75 ease-out group-hover:rotate-12 group-hover:scale-0 group-hover:opacity-0 group-active:rotate-12 group-active:scale-0 group-active:opacity-0"
              />
              {/* Hover icon - Pen */}
              <FontAwesomeIcon
                icon={faPencil}
                className="text-lime-400 text-sm absolute inset-0 opacity-0 scale-150 rotate-[-30deg] transition-all duration-200 ease-in delay-75 group-hover:opacity-100 group-hover:scale-100 group-hover:rotate-0 group-active:opacity-100 group-active:scale-100 group-active:rotate-0"
              />
            </span>
            {post.author || 'Anon'}
          </span>
          <span className="inline-flex text-xs md:text-sm items-center gap-1 tracking-tighter" suppressHydrationWarning>
            <FontAwesomeIcon icon={faCalendar} />
            {new Date(post.created_at).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: '2-digit',
              hour: 'numeric',
              // minute: '2-digit',
              // hour12: false,    // optional: 24-hour format
              // timeZone: 'Africa/Lagos',
            })}
          </span>
          <div className="flex gap-4">
            <Link href={`/read/category/${post.category?.slug}`} aria-label="Link to Category page"
              className="bg-lime-400/10 text-lime-400 active:text-lime-200 hover:scale-105 active:scale-95 transition duration-200 px-3 py-1 rounded-full text-sm font-medium tracking-tighter">
              {post.category?.name || 'General'}
            </Link>
            <Link href={`/read/subcategory/${post.subcategory?.slug}`} aria-label="Link to Subcategory page"
              className="bg-pink-400/10 text-pink-400 active:text-pink-200 hover:scale-105 active:scale-95 transition duration-200 px-3 py-1 rounded-full text-sm font-medium tracking-tighter">
              {post.subcategory?.name || 'General'}
            </Link>
          </div>
          <div className="inline-block">
            <span className="flex gap-3.5">
              <Link href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=https://verycodedly.com/read/${post.slug}`} target="_blank" rel="noopener noreferrer" className="hover:text-lime-500 transition duration-400 active:text-lime-400 hover:scale-110 active:scale-60 text-lg" title="Share on Twitter">
                <FontAwesomeIcon icon={faTwitter} size="1x" />
              </Link>
              <Link href={`https://www.linkedin.com/sharing/share-offsite/?url=https://verycodedly.com/read/${post.slug}`} target="_blank" rel="noopener noreferrer" className="hover:text-lime-500 transition duration-400 active:text-lime-400 hover:scale-110 active:scale-60 text-lg" title="Share on LinkedIn">
                <FontAwesomeIcon icon={faLinkedinIn} size="1x" />
              </Link>
              <Link href={`https://www.facebook.com/sharer/sharer.php?u=https://verycodedly.com/read/${post.slug}`} target="_blank" rel="noopener noreferrer" className="hover:text-lime-500 transition duration-400 active:text-lime-400 hover:scale-110 active:scale-60 text-lg" title="Share on Facebook">
                <FontAwesomeIcon icon={faFacebook} size="1x" />
              </Link>
              <Link href={`https://wa.me/?text=${encodeURIComponent(post.title + " — https://verycodedly.com/read/" + post.slug)}`} target="_blank" rel="noopener noreferrer" className="hover:text-lime-500 transition duration-400 active:text-lime-400 hover:scale-110 active:scale-60 text-lg" title="Share on WhatsApp">
                <FontAwesomeIcon icon={faWhatsapp} size="1x" />
              </Link>
              <button onClick={() => navigator.clipboard.writeText(`https://verycodedly.com/read/${post.slug}`)} className="hover:text-lime-400 transition duration-400 active:text-lime-500 hover:scale-110 active:scale-60 text-lg" title="Copy link">
                <FontAwesomeIcon icon={faCopy} size="1x" />
              </button>
            </span>
          </div>
        </div>

        <h1 className="text-2xl sm:text-3xl md:text-4xl font-black mb-4 sm:mb-6 bg-gradient-to-r from-white via-lime-200 to-white bg-clip-text text-transparent leading-tighter">
          {post.title || 'Untitled Post'}
        </h1>

        <p className="text-gray-300/80 text-sm sm:text-base tracking-wide italic border-l-4 border-lime-400/50 rounded-sm pl-4 mb-6">
          {post.excerpt || 'No excerpt available for this post.'}
        </p>
      </div>

      {/* Post Content */}
      <div
        // initial={{ opacity: 0, y: 20 }}
        // animate={{ opacity: 1, y: 0 }}
        // transition={{ duration: 0.5 }}
        className="mb-8 sm:mb-12 space-y-6"
      >
        {contentJson && contentJson.blocks && Array.isArray(contentJson.blocks) ? (
          contentJson.blocks.map((block, index) => {
            try {
              switch (block.type) {
                case 'heading': {
                  // eslint-disable-next-line @typescript-eslint/no-explicit-any
                  const HeadingTag = `h${block.level ?? 2}` as any;
                  return (
                    <HeadingTag key={index} className="text-lg sm:text-2xl text-white font-semibold border-l-4 border-lime-400 rounded-sm pl-3 leading-tight">
                      {block.content || 'Untitled Section'}
                    </HeadingTag>
                  );
                }
                case 'paragraph':
                  return <p key={index} className="text-sm sm:text-base text-gray-300 leading-relaxed">{formatPostText(block.content) || 'No content available.'}</p>;
                case 'list':
                  return (
                    <ul key={index} className={`${block.style === 'number' ? 'list-decimal' : 'list-disc'} list-outside ml-4 sm:ml-6 space-y-3 text-sm sm:text-base text-gray-300`}>
                      {block.items?.length ? block.items.map((item, i) => <li key={i} className="hover:text-lime-400 active:text-lime-400 transition-colors">{formatPostText(item)}</li>) : <li>No items.</li>}
                    </ul>
                  );
                case 'link':
                  return (
                    <p key={index} className="text-center">
                      <Link href={block.url || '#'} target="_blank" rel="noopener noreferrer" className="inline-block mt-2 text-lime-400 hover:text-white underline underline-offset-2 transition-colors text-sm sm:text-base">
                        {block.text || 'Learn more'}
                      </Link>
                    </p>
                  );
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
                                  {formatPostText(cell)}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  );
                case 'callout':
                  return (
                    <div key={index} className="p-3 sm:p-4 border border-pink-500/20 bg-zinc-900/50 rounded-xl text-gray-300/90 italic backdrop-blur-sm shadow-lg text-sm">
                      💡 {formatPostText(block.content) || 'No callout content.'}
                    </div>
                  );
                case 'code':
                  return <CodeBlock key={index} block={block} />;
                default:
                  // console.warn('PostContent: Unrecognized block →', block);
                  return null;

                case 'reviewImg':
                  if (!block.imageUrl) return null;
                  return (
                    <Motion.div
                      key={index}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6 }}
                      className="my-12 mx-auto relative w-full max-w-full group overflow-hidden rounded-2xl select-none"
                    >
                      <Image
                        src={block.imageUrl}
                        alt={block.imageAlt || 'First Look'}
                        width={800}
                        height={500}
                        className="w-full object-cover brightness-90 group-hover:brightness-100 transition-all duration-500"
                        loading="eager"
                        priority={index < 3}  //  prioritize first few images
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 92vw, 1200px"
                      />

                      <p className="absolute bottom-0 sm:bottom-3 left-0 sm:left-3 right-4 w-fit text-gray-50/50 group-hover:opacity-0 group-active:opacity-0 bg-black/15 backdrop-blur-sm md:backdrop-blur-md rounded-lg px-2 py-1 text-xs md:text-sm">
                        {block.imageCaption || 'First Look'}
                      </p>
                    </Motion.div>
                  );
              }
            } catch (err) {
              console.error('PostContent: Error rendering block →', block, err);
              return (
                <div key={index} className="text-red-400 bg-zinc-900/60 p-2 rounded-md text-xs sm:text-sm border border-red-600/20 mx-4">
                  Error rendering block #{index + 1}
                </div>
              );
            }
          })
        ) : (
          <div className="text-yellow-400 bg-zinc-900/60 p-3 sm:p-4 rounded-xl border border-yellow-500/30 mx-4 text-sm sm:text-base">
            No content blocks available.
            {post.content_plain_text && <p className="text-gray-300 mt-2">{post.content_plain_text}</p>}
          </div>
        )}
      </div>

      {/* Gallery */}
      {post.images && post.images.length > 0 && (<div className="mb-8 sm:mb-12">
        <h2 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6 text-white flex items-center gap-4">
          <span className="w-3 h-3 rounded-full bg-lime-400" />
          Gallery
        </h2>
        {post.images && post.images.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {post.images.map((img, index) => (
              <div key={img.id || index} className="group relative overflow-hidden rounded-2xl bg-black/50 select-none">
                <Image src={img.image || 'read-post-image.png'} alt={img.alt || 'Gallery image'} width={400} height={300}
                  className="w-full h-56 sm:h-58 object-cover group-hover:scale-105 group-active:scale-105 transition-transform duration-500"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                {(img.alt || img.caption) && (
                  <div className="absolute -bottom-0.5 sm:bottom-2 left-0 sm:left-2 w-fit bg-black/15 group-hover:bg-transparent group-active:bg-transparent backdrop-blur-md group-hover:!backdrop-blur-none group-active:!backdrop-blur-none rounded-lg px-2 py-1">
                    {img.caption && <p className="text-gray-50/80 group-hover:opacity-0 group-active:opacity-0 text-xs mb-1">{img.caption}</p>}
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-400 italic text-sm sm:text-base">No additional images available.</p>
        )}
      </div>
      )}

      {/* Tags */}
      <div className="mb-8 sm:mb-12">
        <h3 className="text-lg sm:text-xl font-semibold mb-4 text-white gap-4 flex items-center">
          <span className="w-3 h-3 rounded-full bg-lime-400" />
          Tags
        </h3>
        {post.tags && Array.isArray(post.tags) && post.tags.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag, index) => (
              <span key={index} className="bg-gray-300/10 hover:bg-lime-400/10 text-gray-300/90 hover:text-lime-300 lowercase px-3 py-1 rounded-full text-sm border border-zinc-800/30 transition-all" tabIndex={0}>
                {tag}
              </span>
            ))}
          </div>
        ) : (
          <p className="text-gray-400 italic text-sm sm:text-base">No tags assigned.</p>
        )}
      </div>

      {/* Related Links */}
      {post.links && post.links.length > 0 && (<div className="mb-8 sm:mb-12">
        <h3 className="text-lg sm:text-xl font-semibold mb-4 text-white gap-4 flex items-center">
          <span className="w-3 h-3 rounded-full bg-lime-400" />
          Related Links
        </h3>
        {post.links && post.links.length > 0 ? (
          <div className="space-y-3">
            {post.links.map((link) => (
              <Link key={link.label} aria-label={`Link for ${link.target_post}`} href={link.external_url || `/read/${link.target_post?.slug || '#'}`}
                target={link.external_url ? '_blank' : '_self'} rel={link.external_url ? 'noopener noreferrer' : ''}
                className="group flex items-center w-fit gap-2 px-4 py-2 bg-gray-300/10 hover:bg-lime-500/10 active:bg-lime-500/10 border border-zinc-800/30
                hover:border-lime-500/20 active:border-lime-500/20 rounded-2xl transition-all text-gray-200 hover:text-lime-300 active:text-lime-300 text-sm sm:text-sm">
                <span className="font-normal">{link.label || 'Related Link'}</span>
                {link.type === 'affiliate' && <span className="text-xs bg-pink-500/20 text-pink-400 px-2 py-1 rounded-full">Affiliate</span>}
                {link.external_url && <FontAwesomeIcon icon={faLongArrowRight} className="group-active:translate-x-1 transition-transform" />}
              </Link>
            ))}
          </div>
        ) : (
          <p className="text-gray-400 italic text-sm sm:text-base">No related links available.</p>
        )}
      </div>
      )}

      {/* Comments */}
      {/* <Motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.6 }} className="mb-8 sm:mb-12">
        <h3 className="text-lg sm:text-xl font-semibold mb-4 text-lime-300 flex items-center gap-2">
          <FontAwesomeIcon icon={faComment} /> Comments {post.comments && post.comments.length > 0 ? `(${post.comments.length})` : ''}
        </h3>
        {post.comments && post.comments.length > 0 ? (
          <div className="space-y-4">
            {post.comments.map((comment) => (
              <div key={comment.id} className="p-3 sm:p-4 bg-zinc-800/50 rounded-xl border border-zinc-700/50 text-gray-200 text-sm sm:text-base">
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-medium text-lime-400">{comment.name || 'Anonymous'}</span>
                  <span className="text-gray-400 text-xs">
                    {new Date(comment.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </span>
                </div>
                <p>{comment.body || 'No comment content.'}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-400 italic text-sm sm:text-base">No comments yet. Be the first to comment!</p>
        )}
      </Motion.div> */}

      <div
        // initial={{ opacity: 0, y: 20 }}
        // animate={{ opacity: 1, y: 0 }}
        // transition={{ duration: 0.6, delay: 0.6 }}
        className="mb-8 sm:mb-12"
      >
        <h3 className="text-lg sm:text-xl font-bold mb-4 text-white flex items-center gap-4">
          <span className="w-3 h-3 rounded-full bg-lime-400" />
          Join the Discussion
        </h3>

        <p className="italic text-gray-400 text-sm sm:text-base mb-6 leading-relaxed">
          Enjoyed this? Ask questions, share your take (hot, lukewarm, or undecided), or follow the thread with people in real time.
          We&apos;re waiting, join us.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {/* YouTube - When videos */}
          <Link
            href="/connect"
            className="group flex items-center w-full group justify-between bg-black/40 rounded-xl transition-all duration-300"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gray-300/10 rounded-lg flex items-center justify-center">
                <div className="relative w-15 h-12 flex-shrink-0">
                  <Image
                    src="/images/favicon-main.svg"
                    alt="VeryCodedly"
                    fill
                    className="object-contain grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 group-active:grayscale-0 group-active:opacity-100 transition-all duration-200"
                  />
                </div>
              </div>
              <div>
                <p className="text-white">VeryCodedly Connect</p>
                <p className="text-sm text-gray-400 italic">Questions, takes & real-time chat</p>
              </div>
            </div>
          </Link>
          {/* Discord - Primary */}
          <Link
            href="https://discord.gg/53wVsqEcbE"
            target="_blank"
            rel="noopener noreferrer"
            className="group w-full flex items-center group justify-between bg-black/40 rounded-xl transition-all duration-300"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gray-300/10 rounded-lg flex items-center justify-center">
                <FontAwesomeIcon icon={faDiscord} className="text-2xl text-gray-400 group-hover:text-indigo-700 group-active:text-indigo-700" />
              </div>
              <div>
                <p className="text-white">Discord Community</p>
                <p className="text-sm text-gray-400 italic">Chat, code sharing & more</p>
              </div>
            </div>
          </Link>

          {/* more if needed, e.g. dev.to, Bluesky */}
        </div>
      </div>

      {/* Meta Footer */}
      <div className="pt-14 pb-8">
        {/* <div className="pt-16 pb-8"> */}
        <div className="relative flex justify-center">
          <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-gray-800 to-transparent" />
          <FontAwesomeIcon
            icon={faCode}
            className="relative bg-black px-4 text-gray-700 text-sm transition-all duration-500 hover:text-lime-400 hover:rotate-180 active:text-lime-400 active:rotate-180"
          />
          {/* </div> */}
          {/* </div> */}
          {/* <div className="text-center text-gray-500 text-sm border-t border-b border-gray-600/60 rounded-md py-8">
          <p className=""> 
            <span className="inline-flex items-center text-gray-700 text-xs sm:text-sm font-medium transition-colors hover:text-lime-400 active:text-lime-400 select-none">
              <FontAwesomeIcon 
                icon={faCode} 
                className="duration-900 hover:rotate-[180deg] hover:scale-120 active:rotate-[180deg] active:scale-140"
              />
            </span> */}

          {/* {post.updated_at && post.updated_at !== post.created_at && (
              <>
                only shows on sm+
                <span className="hidden sm:inline"> • </span>

                Updated date — drops to new line on mobile, stays inline on sm+
                <span>
                  Updated{' '}
                  {new Date(post.updated_at).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </span>
              </>
            )} */}
          {/* </p> */}
        </div>
      </div>
    </>
  );
}