
## For cosmos-SDK native solution

```
cd checkers-minimal
make proto-gen
```

Setup
```
cd chain-minimal2
make install
make init
minid start
```

`make init` required when genesis changes


Check commands
```
minid tx --help
minid tx checkers --help
```

Check queries
```
minid query --help
```


### Using

Get addresses (created by `make init`)
```
minid keys list --keyring-backend test
```

Create game
```
minid tx checkers create id1 \
    <alice address> \
    <bob address> \
    --from alice --yes
```

Check storage (need to stop chain)
```
minid export
```
Should see something like this in checkers part
```json
{
  "checkers": {
    "params": {},
    "indexedStoredGameList": [
      {
        "index": "id1",
        "storedGame": {
          "board": "*b*b*b*b|b*b*b*b*|*b*b*b*b|********|********|r*r*r*r*|*r*r*r*r|r*r*r*r*",
          "turn": "b",
          "black": "mini1nymgpjxq6x952f7g73twntka7dfxkyt4cjpn7w",
          "red": "mini1spxev8tv5uqlqe9ur42leh6yqsx69yl4xr7dtk"
        }
      }
    ]
  }
}
```

To get while chain running
```
minid query checkers get-game id1
```

## For ignite CLI

```
cd checkers
ignite generate proto-go
ignite chain serve
```
```
checkersd status
```

For GUI
```
cd vue
npm install
npm run dev
```

Create a singleton

--no-message. If you omit it, Ignite CLI creates an sdk.Msg and an associated service whose purpose is to overwrite your SystemInfo object. However, your SystemInfo.NextId must be controlled/incremented by the application and not by a player sending a value of their own choosing. Ignite CLI still creates convenient getters.
```
ignite scaffold single systemInfo nextId:uint \
    --module checkers \
    --no-message

```




