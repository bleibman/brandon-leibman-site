import { useState } from "react";

interface Props {
  name: string;
  initials: string;
}

/** Shows /photo.jpg, or the person's initials if the image is missing. */
export default function Photo({ name, initials }: Props) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="photo photo-fallback" role="img" aria-label={name}>
        {initials}
      </div>
    );
  }

  return (
    <img
      className="photo"
      src="/photo.jpg"
      alt={name}
      width={800}
      height={800}
      onError={() => setFailed(true)}
    />
  );
}
