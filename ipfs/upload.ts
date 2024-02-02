import makeCollection from "./src/upload/makeCollection.js";
// @ts-ignore
import KEYS from "./keys.json" assert {type: "json"}

import * as path from "path"
import upload from "./src/upload/upload.js";

// const DOWNLOAD_BASE_URL: string = "https://ipfs.io/ipfs/"
const DOWNLOAD_BASE_URL: string = "https://{}.ipfs.nftstorage.link/"

async function main(): Promise<void> {
  // TODO: input directory as path param or something
  const inputDir = "data/upload/basketball"

  const collectionDump: string = await makeCollection(
    path.resolve(inputDir)
  )
  const cid = await upload(collectionDump)
}

async function download(cid: string) {
  const response = await fetch(DOWNLOAD_BASE_URL.replace("{}", cid))
  return await response.text()
}

main()
  .then(() => {
    console.log("Done!")
  })
