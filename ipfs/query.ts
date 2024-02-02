import {queryVectors} from "./src/query/queryVectors.js";
import {download} from "./src/download/download.js";


async function main(): Promise<void> {
  // TODO: cid and query as path params
  const inputCid: string = "bafybeibak4ysn4dsnscpyfd5w6xx5d3o52r6j7r3tdxqacnjjmanfodqu4"
  const query: string = "Who played Emmet Brickowski in the lego movie?"
  console.log(`Running query with cid ${inputCid} and query ${query}`)

  const start = Date.now()
  const content = await download(inputCid)
  const response = await queryVectors(content, query)
  console.log(`Time elapsed: ${(Date.now() - start) / 1000} seconds`)
  console.log("======= RESPONSE =======")
  console.log(response)
}

main()
  .then(() => {
    console.log("Done!")
  })
