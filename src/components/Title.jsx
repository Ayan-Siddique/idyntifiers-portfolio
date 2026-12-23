'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { RevealText, SplitTextReveal } from '@/components/ui/text-reveal';

const HEADING_TEXT_CLASS =
  'block break-words text-[32px] leading-[1.1] font-semibold tracking-[-0.02em] text-[#FFFFFF] sm:text-[38px] sm:leading-[1.08] md:text-[46px] md:leading-[1.07] lg:text-[54px] lg:leading-[1.06] xl:text-[62px] xl:leading-[1.05]';

export function Title({
  eyebrow,
  heading,
  subHeading,
  description,
  linkText,
  linkHref,
  className = ''
}) {
  const headingWords = heading ? heading.trim().split(/\s+/).filter(Boolean).length : 0;
  const subHeadingDelay = 0.08 + headingWords * 0.052;

  return (
    <div
      className={`w-full border-b border-[#292929] bg-[#080808] pt-4 pb-12 sm:pt-6 sm:pb-14 md:pt-8 md:pb-16 lg:pb-20 ${className}`.trim()}
    >
      {eyebrow && (
        <RevealText delay={0} yOffset={8} duration={0.55}>
          <p className="mb-5 text-xs font-semibold tracking-[0.2em] text-[#FF7900] uppercase md:mb-7">
            {eyebrow}
          </p>
        </RevealText>
      )}

      <div className="flex flex-col gap-7 md:flex-row md:items-center md:justify-between md:gap-10 lg:gap-16">
        {/* Left Column: Main Heading & Subheading (~55% width on desktop) */}
        <div className="min-w-0 md:w-[56%] lg:w-[55%]">
          <h2>
            <SplitTextReveal
              text={heading}
              delay={0.08}
              stagger={0.052}
              duration={0.72}
              className={HEADING_TEXT_CLASS}
            />
            {subHeading && (
              <SplitTextReveal
                text={subHeading}
                delay={subHeadingDelay}
                stagger={0.052}
                duration={0.72}
                className={HEADING_TEXT_CLASS}
              />
            )}
          </h2>
        </div>

        {/* Right Column: Supporting Description + Optional Navigation Link (~35–40% width) */}
        <div className="flex min-w-0 flex-col items-start md:w-[38%] lg:w-[37%]">
          {description && (
            <RevealText delay={0.34} yOffset={12} duration={0.68}>
              <p className="text-base leading-[1.6] text-[#A3A3A3] sm:text-lg lg:text-[20px] xl:text-[21px]">
                {description}
              </p>
            </RevealText>
          )}

          {linkText && linkHref && (
            <RevealText delay={0.5} yOffset={10} duration={0.62}>
              <Link
                href={linkHref}
                className="group relative mt-7 inline-flex items-center gap-2.5 border-b border-[#292929] pb-2 text-[15px] font-semibold text-[#FFFFFF] transition-colors duration-300 hover:text-[#FFFFFF] md:mt-8 md:text-base"
              >
                <span>{linkText}</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-[#FF7900] transition-transform duration-300 ease-out group-hover:translate-x-1 group-hover:-translate-y-1"
                />
                <span
                  aria-hidden="true"
                  className="absolute -bottom-px left-0 h-[1.5px] w-0 bg-[#FF7900] transition-all duration-300 ease-out group-hover:w-full"
                />
              </Link>
            </RevealText>
          )}
        </div>
      </div>
    </div>
  );
}

export default Title;
