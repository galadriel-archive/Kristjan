# IPFS based vector store MVP

## Explanation

This directory contains 2 scripts for a proof-of-concept vector querying setup,
using IPFS as the data store and local ChromaDB for querying.

Upload:

- Reads a directory of .txt files (input is just dir name)
- Creates embeddings and formats data (add sources, texts, etc)
- File contents are split to strings with 200 char length
- Uploads the whole formatted dataset with embeddings to IPFS using nft.storage

Example: https://bafybeibak4ysn4dsnscpyfd5w6xx5d3o52r6j7r3tdxqacnjjmanfodqu4.ipfs.nftstorage.link/

Query:

- Checks if already has queried that file before (does ./data/download/{cid}.txt exist) if does returns response from
  cache since CIDs are immutable
- Downloads DB from ipfs by CID if not in cache
- Makes chroma collection from the downloaded DB
- Queries DB by input string

Obvious tradeoffs with this approach:
- If you want to modify your data you will need to upload a whole new dataset
- Performance is not optimal but could be improved with proper caching on DB level etc as well
- Relying on third-party service providers (nft.storage and OpenAI)

**Example:**

Upload lego_movie dataset (upload.ts has hardcoded directory name currently)

```bash
npm run upload
```

Saves file to IPFS and for convenience adds CID to ./data/upload/cids.json

**Output:**

```bash
Stored blob in IPFS with cid: bafybeibak4ysn4dsnscpyfd5w6xx5d3o52r6j7r3tdxqacnjjmanfodqu4
```

Now "client" can query that data by CID and string query:

query and CID hardcoded in query.ts file for now

```typescript
const inputCid: string = "bafybeibak4ysn4dsnscpyfd5w6xx5d3o52r6j7r3tdxqacnjjmanfodqu4"
const query: string = "Who played Emmet Brickowski in the lego movie?"
```

```bash
npm run query
```

**Output:**

```bash
Time elapsed: 1.017 seconds
======= RESPONSE =======
{
  ids: [ [ 'id0-41', 'id0-40', 'id0-1', 'id0-48' ] ],
  distances: [
    [
      0.24948577616771392,
      0.3636431591695011,
      0.38361561870262867,
      0.3865045851819924
    ]
  ],
  metadatas: [ [ [Object], [Object], [Object], [Object] ] ],
  embeddings: null,
  documents: [
    [
      '    Chris Pratt as Emmet Brickowski, an everyman and construction worker from Bricksburg who is initially mistaken for the Special.',
      'Main article: List of The Lego Movie characters',
      'arner Bros. Pictures. It was written and directed by Phil Lord and Christopher Miller from a story they co-wrote with Dan and Kevin Hageman, based on the Lego line of construction toys. The film stars',
      '    Nick Offerman as MetalBeard, a pirate-like Master Builder seeking revenge on Lord Business for taking his body parts following an earlier encounter and causing him to remake his body from bricks.['
    ]
  ],
  uris: null,
  data: null
}
```

If gets file from cache takes around 0.8 sec :O, surprisingly small difference

## Setup

### Run chroma client locally

Install

```bash
python -m venv venv
source venv/bin/activate
pip install chromadb
```

Run ChromaDB

```bash
chroma run --path ./chroma_db
```

### Setup API keys
Create nft.storage and OpenAI API keys and save in keys.json

```json
{
  "storage_api_key": "key here",
  "openai_key": "openai api key here"
}
```

Save keys in key.json

### Upload directory of .txt files

Modify file directory name in upload.ts (if want to add custom files etc)
```bash
npm run upload
```

Add output from previous command to query.ts and add a custom text query
```bash
npm run query
```


