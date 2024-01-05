import torch
from torch import nn

model = nn.Linear(1, 1)  # this is our simple model
x = torch.randn(1, 1)

model.eval()
model.to('cpu')

model_name = "network.onnx"
torch.onnx.export(
    model,  # model
    x,  # model input
    "network.onnx",  # location to store model in ONNX
    export_params=True,  # should include the neural network parameters
    opset_version=10,  # the ONNX version
    do_constant_folding=True,  # should execute constant folding for optimization
    input_names=['input'],  # model's input name
    output_names=['output'],  # model's output name
    dynamic_axes={  # variable length axes
        'input': {0: 'batch_size'},
        'output': {0: 'batch_size'}
    }
)
print(f"Saved model to {model_name}")
