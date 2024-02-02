// const DOWNLOAD_BASE_URL: string = "https://ipfs.io/ipfs/"
import path from "path";
import fs from "fs";

const DOWNLOAD_BASE_URL: string = "https://{}.ipfs.nftstorage.link/"

export async function download(cid: string): Promise<string> {
  // TODO: add caching
  const filename: string = path.resolve(`data/download/${cid}.txt`)
  const responseFromCache: string | null = await readFromCache(filename)
  if (responseFromCache) {
    console.log(`Got response from cache for cid ${cid}`)
    return responseFromCache
  }
  const response = await fetch(DOWNLOAD_BASE_URL.replace("{}", cid))
  const content: string = await response.text()
  await saveFile(filename, content)
  return content
}

async function readFromCache(filename: string): Promise<string | null> {
  try {
    return fs.readFileSync(filename).toString()
  } catch (e) {
    return null
  }
}

async function saveFile(filename: string, content: string): Promise<void> {
  try {
    fs.writeFileSync(filename, content)
  } catch (e) {
  }
}
