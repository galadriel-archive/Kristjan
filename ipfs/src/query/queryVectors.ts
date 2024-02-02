import {ChromaClient, OpenAIEmbeddingFunction} from "chromadb"
// @ts-ignore
import KEYS from "../../keys.json" assert {type: "json"}

export async function queryVectors(collectionData: string, query: string) {
  const collectionContent: any[] = JSON.parse(collectionData)
  const client = new ChromaClient()
  const embedder = new OpenAIEmbeddingFunction({
    openai_api_key: KEYS.openai_key,
  })
  const collectionName = "query_collection"
  await client.deleteCollection({name: collectionName})
  const collection = await client.createCollection({
    name: collectionName,
    embeddingFunction: embedder,
  })
  await collection.add({
    // @ts-ignore
    ids: collectionContent.ids,
    // @ts-ignore
    embeddings: collectionContent.embeddings,
    // @ts-ignore
    metadatas: collectionContent.metadatas,
    // @ts-ignore
    documents: collectionContent.documents,
  })
  return await collection.query({
    nResults: 4,
    queryTexts: [query],
  })
}