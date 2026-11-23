// Shared by input, textarea and select so the three never drift apart. Lives in its own module
// rather than beside <Field> because a file that exports both components and plain functions
// breaks react-refresh's fast reload.
//
// A hairline box on white with a heavy ink border on focus. The focus ring is the 2px gold
// halo, which is a non-text accent so it needs no contrast against the paper.
export default function controlClasses(hasError) {
    return `w-full rounded-sm border px-3.5 py-2.5 min-h-11 font-body text-base bg-white text-usb-charcoal placeholder:text-usb-muted/70 outline-none transition-colors duration-150 ${
        hasError
            ? 'border-red-600 focus:border-red-600 focus:ring-2 focus:ring-red-200'
            : 'border-usb-border hover:border-usb-charcoal/60 focus:border-usb-charcoal focus:ring-2 focus:ring-usb-gold'
    }`
}
