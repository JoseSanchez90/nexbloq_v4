import Image from "next/image";

export function Sculpture() {
  return (
    <div
      className="relative z-10 grid h-full w-full place-items-center"
      aria-hidden="true"
    >
      <Image
        src="/images/cube-ox.avif"
        alt=""
        width={2091}
        height={1966}
        sizes="(max-width: 640px) 70vw, (min-width: 1536px) 430px, 380px"
        priority
        draggable={false}
        className="h-auto w-full max-w-95 animate-[cube-float_5.6s_ease-in-out_infinite] object-contain motion-reduce:animate-none 2xl:max-w-107.5"
      />
    </div>
  );
}
