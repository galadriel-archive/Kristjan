Code based on this [article](https://medium.com/@vid.kersic/demystifying-zkml-0f3dff7194b9),
with bugfixes

```
pip install -r requirements.txt
cd ezkl
```

### Generate model onnx representation 
creates network.onnx file

```
python model.py
```

### Install ezkl CLI (restart terminal after install)

```
curl https://hub.ezkl.xyz/install_ezkl_cli.sh | bash
ezkl table -M network.onnx
```

### Create circuit configuration
Creates settings.json file

```
ezkl gen-settings -M network.onnx
```

### Generate SRS

SRS - structured reference string, a crucial component required for most zk-SNARK schemes. The SRS is created
through a trusted setup procedure

Creates kzg.srs file

```
ezkl get-srs -S settings.json --srs-path=kzg.srs
```

### Compile ONNX model

Creates network.ezkl file
```
RUST_LOG=trace ezkl compile-circuit -M network.onnx -S settings.json --compiled-circuit network.ezkl
```

### Create circuit

```
RUST_LOG=trace ezkl setup -M network.ezkl --srs-path=kzg.srs --vk-path=vk.key --pk-path=pk.key
```

This creates circuit specific keys:
vk.key (verification key) and pk.key (proving key)

These keys can be used indefinitely, as long as the model does not change

### Generate a witness (creates witness.json)

```
RUST_LOG=trace ezkl gen-witness -M network.ezkl -D input.json
```

### Generate a ZK proof (creates model.proof)

```
ezkl prove -M network.ezkl --witness witness.json --pk-path=pk.key --proof-path=model.proof --srs-path=kzg.srs
```

This proof can be shared with the verifying party

### Verify proof
```
ezkl verify --proof-path=model.proof --settings-path=settings.json --vk-path=vk.key --srs-path=kzg.srs
```

Should see "verified: true" 


### To generate a solidity verifying contract (creates verif.sol)
```
ezkl create-evm-verifier --srs-path=kzg.srs --vk-path vk.key --sol-code-path verif.sol --settings-path=settings.json
```

The generated contract is completely crazy and impossible to understand what is going on..

After deploying this can verify on-chain https://docs.ezkl.xyz/verifying_on-chain/

