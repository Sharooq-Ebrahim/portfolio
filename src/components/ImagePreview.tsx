import { useId, useRef, useState } from "react";
import { Expand, X } from "lucide-react";

export interface PreviewImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
  srcSet?: string;
  sizes?: string;
}

export function ImagePreview({
  image,
  name,
  className = "",
}: {
  image: PreviewImage;
  name: string;
  className?: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [opened, setOpened] = useState(false);
  const labelId = useId();
  return (
    <>
      <figure className={"image-preview " + className}>
        <button
          type="button"
          className="image-preview-trigger"
          onClick={() => {
            setOpened(true);
            dialog.current?.showModal();
          }}
          aria-label={"Enlarge " + name + " interface preview"}
        >
          <img
            src={image.src}
            srcSet={image.srcSet}
            sizes={image.sizes}
            alt={image.alt}
            width={image.width}
            height={image.height}
            loading="lazy"
            decoding="async"
          />
          <span className="image-expand">
            <Expand size={15} />
            <span>Enlarge</span>
          </span>
        </button>
        <figcaption>{image.caption}</figcaption>
      </figure>
      <dialog
        ref={dialog}
        className="image-dialog"
        aria-labelledby={labelId}
        onClose={() => setOpened(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div className="image-dialog-header">
          <p id={labelId}>{name} / interface preview</p>
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            aria-label="Close image preview"
          >
            <X size={21} />
          </button>
        </div>
        {opened && (
          <img
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            decoding="async"
          />
        )}
        <p className="image-dialog-caption">{image.caption}</p>
      </dialog>
    </>
  );
}
