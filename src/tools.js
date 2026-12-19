const toolFiles = { fist: 'fist.webp', hammer: 'hammer.webp', slice: 'slice.webp', bomb: 'bomb.webp' };

export function toolSvg(id) {
  const key = Object.hasOwn(toolFiles, id) ? id : 'hammer';
  return `<img class="tool-art-photo" src="${import.meta.env.BASE_URL}assets/tools/${toolFiles[key]}" alt="" aria-hidden="true" draggable="false">`;
}
