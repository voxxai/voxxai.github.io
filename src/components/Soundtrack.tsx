"use client";

import { useState } from "react";
import Image from "next/image";
import { Segmented } from "@/components/site/primitives";

const sounds = [
  {
    id: "uptempo",
    label: "Hardcore & uptempo",
    title: "GPF.",
    kicker: "My first choice.",
    description:
      "Hardcore, frenchcore and uptempo are what I listen to most. GPF is my favourite. Krowdexx, Yoshiko and Deadly Guns are in the rotation too.",
    note: "Favourite artist / GPF",
    image: "/gpf-live.webp",
    alt: "GPF on stage in a pink outfit in front of a festival crowd",
    caption: "GPF / HARDCORE & UPTEMPO",
  },
  {
    id: "u2",
    label: "U2",
    title: "U2",
    kicker: "Next in the rotation.",
    description:
      "After hardcore and uptempo, it's U2. A favourite I keep coming back to, with their own place in my music collection and stream playlists.",
    note: "Rock / U2",
    image: "/u2-live.webp",
    alt: "U2 performing on stage under blue lights",
    caption: "U2 / NEXT IN THE ROTATION",
  },
] as const;

type SoundId = (typeof sounds)[number]["id"];

export function Soundtrack() {
  const [selected, setSelected] = useState<SoundId>("uptempo");
  const sound = sounds.find((item) => item.id === selected) ?? sounds[0];

  return (
    <div className="vx-soundtrack" data-sound={sound.id}>
      <div className="vx-sound-photo">
        <Image src={sound.image} alt={sound.alt} fill sizes="100vw" />
      </div>
      <div className="vx-sound-copy">
        <p className="vx-kicker">05 / The soundtrack</p>
        <Segmented
          value={selected}
          options={sounds.map((item) => item.id)}
          onChange={setSelected}
          layoutId="sound-pill"
          label="Choose a music style"
          labelFor={(id) => sounds.find((item) => item.id === id)?.label ?? id}
        />
        <div id="sound-story" aria-live="polite" aria-atomic="true">
          <p className="vx-sound-kicker">{sound.kicker}</p>
          <h2 id="soundtrack-title">{sound.title}</h2>
          <p className="vx-lead">{sound.description}</p>
          <p className="vx-note">{sound.note}</p>
        </div>
      </div>
      <p className="vx-sound-caption">{sound.caption}</p>
    </div>
  );
}
