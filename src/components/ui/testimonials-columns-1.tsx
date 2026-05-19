"use client";

import React from "react";
import { motion } from "motion/react";

export type Testimonial = {
  text: string;
  image: string;
  name: string;
  role: string;
};

type Props = {
  className?: string;
  testimonials: Testimonial[];
  duration?: number;
};

export const TestimonialsColumn = ({ className, testimonials, duration = 10 }: Props) => {
  return (
    <div className={className}>
      <motion.div
        animate={{ translateY: "-50%" }}
        transition={{
          duration,
          repeat: Infinity,
          ease: "linear",
          repeatType: "loop",
        }}
        className="flex flex-col gap-6 pb-6"
      >
        {[
          ...new Array(2).fill(0).map((_, index) => (
            <React.Fragment key={index}>
              {testimonials.map(({ text, image, name, role }, i) => (
                <div
                  className="vs-card p-8 rounded-3xl max-w-xs w-full"
                  key={`${index}-${i}`}
                >
                  <div className="text-[16px] md:text-[17px] leading-[1.6] text-[var(--color-fg-muted)]">
                    {text}
                  </div>
                  <div className="flex items-center gap-3 mt-5">
                    <img
                      width={40}
                      height={40}
                      src={image}
                      alt={name}
                      className="h-10 w-10 rounded-full object-cover border border-white/10"
                    />
                    <div className="flex flex-col">
                      <div className="text-[15px] font-medium tracking-tight leading-5 text-white">
                        {name}
                      </div>
                      <div className="text-[13px] leading-5 text-[var(--color-fg-faint)] tracking-tight">
                        {role}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </React.Fragment>
          )),
        ]}
      </motion.div>
    </div>
  );
};
