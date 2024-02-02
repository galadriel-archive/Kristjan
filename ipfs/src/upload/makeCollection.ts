import * as fs from "fs"
import {ChromaClient, IncludeEnum, OpenAIEmbeddingFunction} from "chromadb"
// @ts-ignore
import KEYS from "../../keys.json" assert {type: "json"}

const CHUNK_SIZE: number = 200

interface Metadata {
  source: string
}

interface CollectionObject {
  id: string
  metadata: Metadata
  content: string
}


export default async function makeCollection(directory: string) {
  const collectionContents = getCollectionInput(directory)
  const collection = await createCollection(collectionContents)
  return collection
}

function getCollectionInput(directory: string) {
  const filteredFiles: string[] = []
  fs.readdirSync(directory).forEach(f => {
    if (f.endsWith(".txt")) filteredFiles.push(f)
  })
  const collectionContents: CollectionObject[] = []
  filteredFiles.forEach((file, i) => {
    const data: Buffer = fs.readFileSync((directory + "/" + file).replace("//", "/"))
    const chunks: string[] = splitStringToChunks(data.toString())
    chunks.forEach((chunk, j) => {
      collectionContents.push({
        id: `id${i}-${j}`,
        metadata: {source: file},
        content: chunk,
      })
    })
  })
  return collectionContents;
}

async function createCollection(content: CollectionObject[]): Promise<string> {
  const client = new ChromaClient()
  const embedder = new OpenAIEmbeddingFunction({
    openai_api_key: KEYS.openai_key,
  })
  const collectionName = "upload_collection"
  await client.deleteCollection({name: collectionName})
  const collection = await client.createCollection({
    name: collectionName,
    embeddingFunction: embedder,
  })
  // TODO: loop through list once.. :D
  await collection.add({
    ids: content.map(c => c.id),
    // @ts-ignore
    metadatas: content.map(c => c.metadata),
    documents: content.map(c => c.content),
  });
  const allResults = await collection.get({
    include: [
      IncludeEnum.Documents,
      IncludeEnum.Embeddings,
      IncludeEnum.Metadatas,
      IncludeEnum.Distances,
    ]
  })
  await client.deleteCollection({name: collectionName})
  return JSON.stringify(allResults)
}

function splitStringToChunks(text: string): string[] {
  // Use a regular expression to match parts of the string up to the specified chunkSize
  const regex = new RegExp('.{1,' + CHUNK_SIZE + '}', 'g');
  return text.match(regex) as Array<string>
}
