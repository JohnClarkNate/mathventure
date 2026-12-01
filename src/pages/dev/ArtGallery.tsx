// Development-only page for reviewing illustrations. Not included in production builds.
import { CountableObject } from '../../components/art/CountableObject'
import { Owl, type OwlPose } from '../../components/art/Owl'
import { OWL_AVATAR, SHAPE_COLORS, type ShapeColor } from '../../components/art/palette'
import { Shape } from '../../components/art/Shape'
import { TensFrame } from '../../components/art/TensFrame'
import { AVATAR_COLORS } from '../../content/profiles'
import { OBJECT_IDS, SHAPE_IDS } from '../../types/content'

const POSES: OwlPose[] = ['idle', 'happy', 'thinking', 'encouraging']

export default function ArtGallery() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-10 px-4 py-8">
      <h1 className="text-4xl font-black">Art gallery (dev only)</h1>

      <section>
        <h2 className="mb-3 text-2xl font-black">Owl poses</h2>
        <div className="flex flex-wrap gap-6">
          {POSES.map((pose) => (
            <figure key={pose} className="flex flex-col items-center rounded-card bg-surface p-4">
              <Owl pose={pose} branch className="h-44 w-auto" />
              <figcaption className="font-bold">{pose}</figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap gap-6">
          {AVATAR_COLORS.map((color) => (
            <Owl key={color} pose="happy" colors={OWL_AVATAR[color]} className="h-24 w-auto" />
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-2xl font-black">Countable objects</h2>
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
        <h2 className="mb-3 text-2xl font-black">Shapes</h2>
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
        <h2 className="mb-3 text-2xl font-black">Tens frames: 7, 14</h2>
        <div className="flex flex-col gap-4">
          <TensFrame object="apple" count={7} label="7 apples" />
          <TensFrame object="star" count={14} label="14 stars" />
        </div>
      </section>
    </main>
  )
}
