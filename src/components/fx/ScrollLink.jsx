import { scrollToId } from "../../lib/smoothScroll.js";

/** Anchor that smooth-scrolls to a section and still works as a plain #link. */
function ScrollLink({ to, onClick, children, ...rest }) {
  return (
    <a
      href={`#${to}`}
      onClick={(event) => {
        event.preventDefault();
        onClick?.(event);
        scrollToId(to);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}

export default ScrollLink;
