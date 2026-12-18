import crypto from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const srcDir =
  'C:/Users/hp/.cursor/projects/c-Users-hp-KAPONGO-ENERGY-CORPORATION-LIMITED/assets'
const outDir = path.resolve('public/photos')
fs.mkdirSync(outDir, { recursive: true })

const shots = [
  {
    file: 'WhatsApp_Image_2026-12-18_at_11.04.22-d0610389-b93d-4b7c-b9fc-0fe314ccfb2a.jpg',
    id: 'distribution-hotstick',
    alt: 'Two electricians at a timber distribution pole in dry grassland. One holds a long insulated operating rod up toward an overhead line and a street light.',
  },
  {
    file: 'WhatsApp_Image_2026-12-18_at_11.04.23__1_-2b59a687-3cd2-4e83-9484-0c1e2f63e283.jpg',
    id: 'transformer-crew',
    alt: 'A crew installing a distribution transformer on a steel platform between timber poles, with a truck-mounted crane and lifting slings.',
  },
  {
    file: 'WhatsApp_Image_2026-12-18_at_11.04.18-7dbfd43c-aa20-4a1c-be0f-44a6678b3c4e.jpg',
    id: 'line-construction',
    alt: 'Line construction beside a truck-mounted crane, with distribution poles, a transformer on the truck bed, and a coil of green conductor in the foreground.',
  },
  {
    file: 'WhatsApp_Image_2026-12-18_at_11.04.29-cd1eaccc-1ab2-4f81-8c72-2f60ebb39791.jpg',
    id: 'transformer-lift',
    alt: 'A truck-mounted crane lifting a distribution transformer while two electricians on the pole hardware guide it onto the platform.',
  },
  {
    file: 'WhatsApp_Image_2026-12-18_at_11.04.45-d071bac0-9fdd-4140-bb8f-7e5958fbd0f4.jpg',
    id: 'transformer-lift-alt',
    alt: 'A truck-mounted crane lifting a distribution transformer while two electricians guide the unit between timber poles.',
    skipIfDuplicateOf: 'transformer-lift',
  },
  {
    file: 'WhatsApp_Image_2026-12-18_at_11.04.27-8b289a51-b1f4-43bd-afa7-dbdd1e83bb0a.jpg',
    id: 'distribution-boards',
    alt: 'An electrician wearing a hard hat and high-visibility vest inspecting a stack of enclosed distribution boards indoors.',
  },
  {
    file: 'WhatsApp_Image_2026-12-18_at_11.04.23-2cc1c18d-ff49-454d-901d-f7d922214897.jpg',
    id: 'trench-works',
    alt: 'Electrical crew during pole and trench works, with one person working in an excavation and a crane truck carrying a transformer behind them.',
  },
  {
    file: 'WhatsApp_Image_2026-12-18_at_11.04.21-f41cd52b-8902-414d-9f35-58f3ad27da5f.jpg',
    id: 'switchgear-room',
    alt: 'Engineers in high-visibility clothing beside a row of floor-standing electrical switchgear panels in a plant room.',
  },
  {
    file: 'WhatsApp_Image_2026-12-18_at_11.04.19-fe016001-902d-4790-a17a-8150dd70e3b6.jpg',
    id: 'panel-wiring',
    alt: 'An electrician in a hard hat and high-visibility vest terminating conductors inside a wall-mounted distribution board.',
  },
  {
    file: 'WhatsApp_Image_2026-12-18_at_11.04.25-b7be0541-085d-4a9d-b9b5-44c93eabbfd5.jpg',
    id: 'switchgear-interior',
    alt: 'An open electrical cabinet during installation, showing a drive unit, control wiring, and a ventilation fan.',
  },
  {
    file: 'WhatsApp_Image_2026-12-18_at_11.04.25__1_-46b12663-b4cb-43a6-b956-e18f94d65341.jpg',
    id: 'conductor-stringing',
    alt: 'Electricians working at a pole-mounted transformer installation, one of them handling an overhead conductor from the pole.',
  },
  {
    file: 'WhatsApp_Image_2026-12-18_at_11.04.28-b27fdcfd-256b-4a60-912d-5e39a2352937.jpg',
    id: 'site-briefing',
    alt: 'A site team in hard hats and high-visibility vests gathered for a briefing beside a building under construction.',
  },
]

function hash(file) {
  const data = fs.readFileSync(path.join(srcDir, file))
  return crypto.createHash('sha1').update(data).digest('hex')
}

const hashes = new Map()
const manifest = []

for (const shot of shots) {
  const source = path.join(srcDir, shot.file)
  const digest = hash(shot.file)
  if (shot.skipIfDuplicateOf && hashes.get(shot.skipIfDuplicateOf) === digest) {
    console.log('skip duplicate', shot.id)
    continue
  }
  hashes.set(shot.id, digest)

  const targetLong = 3840
  let fullBuf = await sharp(source).rotate().toBuffer()
  let fullMeta = await sharp(fullBuf).metadata()
  const sourceLong = Math.max(fullMeta.width ?? 1, fullMeta.height ?? 1)

  while (Math.max(fullMeta.width ?? 1, fullMeta.height ?? 1) * 2 < targetLong) {
    const stepLandscape = (fullMeta.width ?? 1) >= (fullMeta.height ?? 1)
    const stepLong = Math.max(fullMeta.width ?? 1, fullMeta.height ?? 1) * 2
    fullBuf = await sharp(fullBuf)
      .resize({
        width: stepLandscape ? stepLong : undefined,
        height: stepLandscape ? undefined : stepLong,
        fit: 'inside',
        kernel: 'lanczos3',
        withoutEnlargement: false,
      })
      .sharpen({ sigma: 0.55, m1: 0.45, m2: 0.2 })
      .toBuffer()
    fullMeta = await sharp(fullBuf).metadata()
  }

  const landscape = (fullMeta.width ?? 1) >= (fullMeta.height ?? 1)
  fullBuf = await sharp(fullBuf)
    .resize({
      width: landscape ? targetLong : undefined,
      height: landscape ? undefined : targetLong,
      fit: 'inside',
      kernel: 'lanczos3',
      withoutEnlargement: false,
    })
    .modulate({ saturation: 1.08, brightness: 1.04 })
    .linear(1.1, -12)
    .sharpen({ sigma: 1, m1: 1, m2: 0.4 })
    .toBuffer()
  fullMeta = await sharp(fullBuf).metadata()
  const fullW = fullMeta.width
  const fullH = fullMeta.height
  const smallW = Math.min(1280, fullW)

  async function writeFull(buffer, id, width, height) {
    const jpg = `${id}-4k.jpg`
    const webp = `${id}-4k.webp`
    const avif = `${id}-4k.avif`
    await sharp(buffer).jpeg({ quality: 92, mozjpeg: true, chromaSubsampling: '4:4:4' }).toFile(path.join(outDir, jpg))
    await sharp(buffer).webp({ quality: 90, effort: 5 }).toFile(path.join(outDir, webp))
    await sharp(buffer).avif({ quality: 68, effort: 4 }).toFile(path.join(outDir, avif))
    return { jpg, webp, avif, width, height }
  }

  async function writeVariant(width, suffix) {
    const input = await sharp(fullBuf).metadata()
    const outW = Math.min(width, input.width)
    const outH = Math.max(1, Math.round((input.height / input.width) * outW))
    const base = sharp(fullBuf).resize({ width: outW, height: outH, fit: 'fill', kernel: 'lanczos3' })
    const jpg = `${shot.id}-${suffix}.jpg`
    const webp = `${shot.id}-${suffix}.webp`
    const avif = `${shot.id}-${suffix}.avif`
    await base.clone().jpeg({ quality: 90, mozjpeg: true, chromaSubsampling: '4:4:4' }).toFile(path.join(outDir, jpg))
    await base.clone().webp({ quality: 88, effort: 5 }).toFile(path.join(outDir, webp))
    await base.clone().avif({ quality: 64, effort: 4 }).toFile(path.join(outDir, avif))
    return { jpg, webp, avif, width: outW, height: outH }
  }

  const small = await writeVariant(smallW, '1280')
  const midW = Math.min(2560, fullW)
  const mid = midW > small.width + 80 ? await writeVariant(midW, '2560') : small
  const large = Math.max(fullW, fullH) > Math.max(mid.width, mid.height) + 40 ? await writeVariant(fullW, '4k') : await writeFull(fullBuf, shot.id, fullW, fullH)

  manifest.push({
    id: shot.id,
    alt: shot.alt,
    width: fullW,
    height: fullH,
    small,
    mid,
    large,
  })
  console.log(shot.id, `source long ${sourceLong}`, '->', `${fullW}x${fullH}`)
}

const lines = manifest
  .map((shot) => {
    const unique = [shot.small, shot.mid, shot.large].filter((item, index, list) => list.findIndex((other) => other.width === item.width) === index)
    const set = (kind) => unique.map((item) => `/photos/${item[kind]} ${item.width}w`).join(', ')
    return `  ${JSON.stringify(shot.id)}: {
    alt: ${JSON.stringify(shot.alt)},
    width: ${shot.width},
    height: ${shot.height},
    jpg: ${JSON.stringify(`/photos/${shot.large.jpg}`)},
    srcSet: {
      avif: ${JSON.stringify(set('avif'))},
      webp: ${JSON.stringify(set('webp'))},
      jpg: ${JSON.stringify(set('jpg'))},
    },
  }`
  })
  .join(',\n')

const ts = `/** Field photographs supplied for this website, sharpened and exported up to 4K. */
export type Photo = {
  alt: string
  width: number
  height: number
  jpg: string
  srcSet: { avif: string; webp: string; jpg: string }
}

export const photos = {
${lines}
} as const satisfies Record<string, Photo>

export type PhotoId = keyof typeof photos
`

fs.mkdirSync(path.resolve('src/data'), { recursive: true })
fs.writeFileSync(path.resolve('src/data/photos.ts'), ts)
console.log('wrote', manifest.length, 'photographs')
