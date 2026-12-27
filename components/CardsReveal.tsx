"use client";

import React from "react";
import { motion, type Variants } from "motion/react";

export const CARD_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const cardItemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 26,
    scale: 0.97,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: CARD_EASE,
    },
  },
};

export interface CardsRevealProps {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
  delayChildren?: number;
}

export function CardsReveal({
  children,
  className = "",
  staggerDelay = 0.08,
  delayChildren = 0.04,
}: CardsRevealProps) {
  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: staggerDelay,
        delayChildren,
      },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: "some" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export interface MotionCardProps {
  children: React.ReactNode;
  className?: string;
  hoverY?: number;
  hoverScale?: number;
  tapScale?: number;
  standalone?: boolean;
  onClick?: React.MouseEventHandler<HTMLDivElement>;
}

export function MotionCard({
  children,
  className = "",
  hoverY = -6,
  hoverScale = 1.015,
  tapScale,
  standalone = false,
  onClick,
}: MotionCardProps) {
  const hoverConfig =
    hoverY !== 0 || hoverScale !== 1
      ? {
          y: hoverY,
          scale: hoverScale,
          transition: {
            type: "spring" as const,
            stiffness: 320,
            damping: 24,
            mass: 0.75,
          },
        }
      : undefined;

  const tapConfig =
    tapScale !== undefined
      ? {
          scale: tapScale,
          transition: {
            type: "spring" as const,
            stiffness: 420,
            damping: 28,
          },
        }
      : undefined;

  if (standalone) {
    return (
      <motion.div
        variants={cardItemVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: "some" }}
        whileHover={hoverConfig}
        whileTap={tapConfig}
        onClick={onClick}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      variants={cardItemVariants}
      whileHover={hoverConfig}
      whileTap={tapConfig}
      onClick={onClick}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default CardsReveal;
