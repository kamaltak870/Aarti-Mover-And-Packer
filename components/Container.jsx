import clsx from "clsx";

// Pure layout primitive — intentionally has no Framer Motion of its own.
// It wraps content that is almost always already animated by its parent
// (SectionHeader, cards, etc.), so animating the wrapper too would just
// double up the motion. Kept as a plain server-renderable component.

const maxWidths = {
  default: "max-w-7xl",
  narrow: "max-w-4xl",
  wide: "max-w-[90rem]",
  full: "max-w-none",
};

export default function Container({ as: Tag = "div", size = "default", className, children, ...props }) {
  return (
    <Tag
      className={clsx("mx-auto w-full px-5 sm:px-8 lg:px-12", maxWidths[size] || maxWidths.default, className)}
      {...props}
    >
      {children}
    </Tag>
  );
}
