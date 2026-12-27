"use client";

import React, { useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "@/lib/i18n/context";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

type HeadingTag = "h1" | "h2" | "h3" | "h4" | "p" | "div" | "span";

export interface WordRevealProps {
  as?: HeadingTag;
  className?: string;
  children: React.ReactNode;
  delay?: number;
  stagger?: number;
  duration?: number;
  start?: string;
}

function splitNodeToWords(node: React.ReactNode, keyPrefix: string): React.ReactNode {
  if (node === null || node === undefined || typeof node === "boolean") {
    return node;
  }

  if (typeof node === "string" || typeof node === "number") {
    const text = String(node);
    const parts = text.split(/(\s+)/);
    return parts.map((part, index) => {
      if (!part) return null;
      if (/^\s+$/.test(part)) {
        return <React.Fragment key={`${keyPrefix}-ws-${index}`}>{part}</React.Fragment>;
      }
      return (
        <span
          key={`${keyPrefix}-w-${index}`}
          className="inline-block overflow-hidden align-bottom pb-[0.12em] -mb-[0.12em]"
        >
          <span
            data-word-reveal="true"
            className="inline-block will-change-transform"
          >
            {part}
          </span>
        </span>
      );
    });
  }

  if (Array.isArray(node)) {
    return node.map((child, idx) => (
      <React.Fragment key={`${keyPrefix}-arr-${idx}`}>
        {splitNodeToWords(child, `${keyPrefix}-${idx}`)}
      </React.Fragment>
    ));
  }

  if (React.isValidElement<{ children?: React.ReactNode }>(node)) {
    if (node.type === React.Fragment) {
      return (
        <React.Fragment key={node.key ?? `${keyPrefix}-frag`}>
          {splitNodeToWords(node.props.children, `${keyPrefix}-frag`)}
        </React.Fragment>
      );
    }

    // Void elements like <br /> have no children
    if (node.props.children === undefined) {
      return node;
    }

    return React.cloneElement(
      node,
      undefined,
      splitNodeToWords(node.props.children, `${keyPrefix}-el`)
    );
  }

  return node;
}

export default function WordReveal({
  as: Tag = "h2",
  className = "",
  children,
  delay = 0,
  stagger = 0.055,
  duration = 0.72,
  start = "top 88%",
}: WordRevealProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const { language } = useLanguage();

  useIsomorphicLayoutEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const words = el.querySelectorAll<HTMLElement>("[data-word-reveal='true']");
    if (!words.length) return;

    if (prefersReducedMotion) {
      gsap.set(words, { yPercent: 0, opacity: 1, clearProps: "transform" });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        words,
        {
          yPercent: 115,
          opacity: 0,
        },
        {
          yPercent: 0,
          opacity: 1,
          duration,
          delay,
          stagger,
          ease: "power3.out",
          clearProps: "transform,willChange",
          scrollTrigger: {
            trigger: el,
            start,
            once: true,
            invalidateOnRefresh: true,
          },
        }
      );
    }, containerRef);

    let cancelled = false;
    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) {
          ScrollTrigger.refresh();
        }
      });
    }

    return () => {
      cancelled = true;
      ctx.revert();
    };
  }, [language, delay, stagger, duration, start]);

  return (
    <Tag
      ref={containerRef as React.RefObject<never>}
      className={className}
    >
      {splitNodeToWords(children, "root")}
    </Tag>
  );
}
