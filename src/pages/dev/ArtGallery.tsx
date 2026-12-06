// Development-only page for reviewing illustrations. Not included in production builds.
import { CountableObject } from '../../components/art/CountableObject'
import { Mascot, type MascotPose } from '../../components/art/Mascot'
import { Avatar } from '../../components/art/Avatar'
import { MASCOT_SHAPES } from '../../content/mascots'
import { SHAPE_COLORS, type ShapeColor } from '../../components/art/palette'
import { Shape } from '../../components/art/Shape'
import { TensFrame } from '../../components/art/TensFrame'
import { PROFILES } from '../../content/profiles'
import { OBJECT_IDS, SHAPE_IDS } from '../../types/content'

const POSES: MascotPose[] = ['idle', 'happy', 'thinking', 'encouraging']

export default function ArtGallery() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-10 px-4 py-8">
      <h1 className="text-4xl font-display font-semibold">Art gallery (dev only)</h1>

      <section>
        <h2 className="mb-3 text-2xl font-display font-semibold">Shape characters</h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {MASCOT_SHAPES.flatMap((shape) =>
            POSES.map((pose) => (
              <figure key={`${shape}-${pose}`} className="flex flex-col items-center rounded-card bg-surface p-3">
                <Mascot shape={shape} pose={pose} ground className="h-36 w-auto" />
                <figcaption className="font-bold">
                  {shape} · {pose}
                </figcaption>
              </figure>
            )),
          )}
        </div>
        <h3 className="mt-6 mb-2 text-xl font-display font-semibold">Together (home page lineup)</h3>
        <div className="flex flex-wrap items-end justify-center gap-2 rounded-card bg-surface p-4">
          {MASCOT_SHAPES.map((shape) => (
            <Mascot key={shape} shape={shape} ground className="h-32 w-auto" />
          ))}
        </div>
        <h3 className="mt-6 mb-2 text-xl font-display font-semibold">Profile avatars</h3>
        <div className="flex flex-wrap items-center gap-6 rounded-card bg-surface p-4">
          {PROFILES.map((p) => (
            <figure key={p.id} className="flex flex-col items-center gap-2">
              <Avatar character={p.character} className="size-24" />
              <Avatar character={p.character} className="size-10" />
              <figcaption className="font-bold">{p.name}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-2xl font-display font-semibold">Countable objects</h2>
        <div className="flex flex-wrap gap-6 rounded-card bg-surface p-4">
          {OBJECT_IDS.map((o) => (
            <figure key={o} className="flex flex-col items-center">
              <CountableObject object={o} className="size-20" />
              <figcaption className="font-bold">{o}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-2xl font-display font-semibold">Shapes</h2>
        <div className="flex flex-wrap gap-6 rounded-card bg-surface p-4">
          {SHAPE_IDS.map((s, i) => (
            <figure key={s} className="flex flex-col items-center">
              <Shape shape={s} color={Object.keys(SHAPE_COLORS)[i % 5] as ShapeColor} className="size-24" />
              <figcaption className="font-bold">{s}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-2xl font-display font-semibold">Tens frames: 7, 14</h2>
        <div className="flex flex-col gap-4">
          <TensFrame object="apple" count={7} label="7 apples" />
          <TensFrame object="star" count={14} label="14 stars" />
        </div>
      </section>
    </main>
  )
}
