import Image from "next/image";
import type { WriteupImage as ImageData } from "@/content/writeup-types";

export default function WriteupImage({ image, alt = image.alt }: { image: ImageData; alt?: string }) {
  return (
    <Image
      src={image.src}
      alt={alt}
      width={image.width}
      height={image.height}
      unoptimized
      className="my-3 inline-block h-auto max-w-full rounded-panel border border-border"
    />
  );
}
