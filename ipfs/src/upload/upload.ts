import {NFTStorage} from "nft.storage"
// @ts-ignore
import KEYS from "../../keys.json" assert {type: "json"}
import path from "path";
import fs from "fs";

const CIDS: string = path.resolve("data/upload/cids.json")

export default async function upload(content: string) {
  const client = new NFTStorage({token: KEYS.storage_api_key})

  const someData = new Blob([content])
  const cid = await client.storeBlob(someData)

  const cids: string[] = JSON.parse(fs.readFileSync(CIDS).toString())
  cids.push(cid)
  fs.writeFileSync(CIDS, JSON.stringify([...new Set(cids)]))
  console.log(`Stored blob in IPFS with cid: ${cid}`)
  return cid
}