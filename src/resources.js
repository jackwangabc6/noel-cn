export function picture(name){
  return new URL('../assets/'+name+'.png',import.meta.url).href
}
export function ensembleUrl(){
  return new URL('../assets/ensemble.mp3',import.meta.url).href
}
export async function recognitionFiles(resolver){
  const wasm=new URL('../vendor/wasm',import.meta.url).href
  return { fileset:await resolver.forVisionTasks(wasm),
    model:new URL('../models/hand_landmarker.task',import.meta.url).href }
}
export async function createWorker(){
  return new Worker(new URL('./hand-worker.js',import.meta.url))
}
