import { useEffect, useRef, useState } from "react";

export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(hover: none), (pointer: coarse)").matches) return;

    let x = 0;
    let y = 0;
    let raf = 0;

    function move(e: MouseEvent) {
      x = e.clientX;
      y = e.clientY;
      const target = e.target as HTMLElement;
      setActive(!!target.closest("a, button, [data-cursor-hover]"));
    }

    function render() {
      if (ref.current) {
        ref.current.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
      }
      raf = requestAnimationFrame(render);
    }

    window.addEventListener("mousemove", move);
    raf = requestAnimationFrame(render);
    return () => {
      window.removeEventListener("mousemove", move);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="cursor-dot"
      style={{
        width: active ? 46 : 26,
        height: active ? 46 : 26,
        backgroundColor: active ? "rgba(150,50,79,0.15)" : "transparent",
      }}
      aria-hidden="true"
    />
  );
}
