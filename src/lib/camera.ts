// Real camera: getUserMedia + frame capture. Works on web; a RN build would
// swap this for react-native-vision-camera.

export async function startCamera(
  video: HTMLVideoElement,
  facing: 'environment' | 'user' = 'environment',
): Promise<MediaStream> {
  if (!navigator.mediaDevices?.getUserMedia) {
    throw new Error('Camera API not supported in this browser')
  }
  const stream = await navigator.mediaDevices.getUserMedia({
    video: {
      facingMode: facing,
      width:  { ideal: 1280 },
      height: { ideal: 1280 },
    },
    audio: false,
  })
  video.srcObject = stream
  video.setAttribute('playsinline', 'true')
  video.muted = true
  await video.play().catch(() => { /* user-gesture may be required */ })
  return stream
}

export function stopCamera(stream: MediaStream | null) {
  stream?.getTracks().forEach(t => t.stop())
}

/** Capture current frame as a JPEG data-URL. Crops to the largest centered square. */
export function captureFrame(video: HTMLVideoElement, maxSize = 640): string {
  const w = video.videoWidth, h = video.videoHeight
  if (!w || !h) return ''
  const side = Math.min(w, h)
  const sx = (w - side) / 2
  const sy = (h - side) / 2

  const c = document.createElement('canvas')
  c.width  = Math.min(maxSize, side)
  c.height = c.width
  const ctx = c.getContext('2d')
  if (!ctx) return ''
  ctx.drawImage(video, sx, sy, side, side, 0, 0, c.width, c.height)
  return c.toDataURL('image/jpeg', 0.82)
}

export function hasCameraSupport(): boolean {
  return !!navigator.mediaDevices?.getUserMedia
}
