// Motion, kept deliberately small. The only thing that animates is content arriving: a short
// fade with a few pixels of travel. Nothing scales, lifts or casts a shadow on hover - hover
// is a colour or underline change, handled in CSS by each component.
//
// <MotionConfig reducedMotion="user"> in App.jsx turns these into plain opacity changes for
// anyone who asked their OS for less motion.

// `index` staggers a list; the delay is capped so a long grid never leaves its last row hanging.
export const fadeUp = (index = 0, base = 0) => ({
    initial: { opacity: 0, y: 8 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1], delay: Math.min(base + index * 0.04, 0.4) }
})

export const fadeDown = (delay = 0) => ({
    initial: { opacity: 0, y: -8 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1], delay }
})
