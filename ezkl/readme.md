Code based on this [article](https://medium.com/@vid.kersic/demystifying-zkml-0f3dff7194b9),
with bugfixes

```
pip install -r requirements.txt
cd ezkl
```

### Generate model onnx representation (creates network.onnx)

```
python model.py
```

### Install ezkl CLI (restart terminal after install)

```
curl https://hub.ezkl.xyz/install_ezkl_cli.sh | bash
ezkl table -M network.onnx
```

### Create circuit configuration

```
ezkl gen-settings -M network.onnx
```

### Generate SRS

SRS - structured reference string, a crucial component required for most zk-SNARK schemes. The SRS is created
through a trusted setup procedure

```
ezkl get-srs -S settings.json --srs-path=kzg.srs
```

41509f380362a8d14401c5ae92073154922fe23e45459ce6f696f58607655db7

### Compile ONNX model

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
