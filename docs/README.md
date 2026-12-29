<img src="../assets/portfolio-cover.png" width="100%" alt="Danish Ali Mir, AI / ML engineer working on computer vision and language models" />

I build local tools for examining plant leaves, sorting household waste and understanding code. Across these projects, I ask what evidence a model should show someone before they act on its answer.

[**View interactive portfolio**](https://danish-ali-mir.github.io/Danish-Ali-Mir/) · [LeafLab](#leaflab) · [RepoMindcode](#repomindcode) · [Waste Sorting Assistant](#waste-sorting-assistant) · [Research interests](#research-interests)

## LeafLab

<img src="./media/leaf.webp" width="320" alt="Illustration of a pepper leaf with brown spots">

LeafLab checks tomato, potato and bell pepper leaves for signs of disease. It estimates discoloration and asks for another photo if the input looks unfamiliar or the prediction is uncertain.

A convolutional neural network reached **93.34% accuracy** across 15 labels on 3,094 held-out PlantVillage photos. The uncertainty checks caught 69 errors and withheld 228 correct predictions. Different views of one leaf could appear in multiple splits, so the results may overestimate performance in the field.

`PyTorch` `Streamlit` `Ollama`

[Source code](https://github.com/Danish-Ali-Mir/LeafLab-AI-Plant-Disease-Detector) · [Experiment report](https://github.com/Danish-Ali-Mir/LeafLab-AI-Plant-Disease-Detector/blob/main/REPORT.md)

## RepoMindcode

<img src="./media/graph.svg" width="320" alt="Illustration of code dependencies">

Which files depend on the module I’m about to change? RepoMindcode combines a graph of dependencies with a search tool for asking questions about a GitHub repository.

The indexer splits source files into chunks and stores embeddings in ChromaDB. The retrieval service sends relevant code and file references to a local Qwen model. Developers can check the answer against the original files and trace dependencies across the repository.

`Python` `ChromaDB` `Qwen`

[Source code](https://github.com/Danish-Ali-Mir/RepoMindcode) · [Backend services](https://github.com/Danish-Ali-Mir/RepoMindcode/tree/main/backend/services)

## Waste Sorting Assistant

<img src="./media/can.webp" width="320" alt="Illustration of a crushed aluminum can">

A MobileNetV2 classifier identifies six types of household waste. When confidence is high enough, a local language model suggests how to dispose of or reuse the item.

Only 20 of the 380 TrashNet test images showed general trash. I compared three training strategies across three random seeds to see how many of those items the model could identify.

| Strategy | Trash recall | Trash precision |
| --- | ---: | ---: |
| Baseline | 78.3% | 90.8% |
| Oversampling | 81.7% | 80.1% |
| Class weighting | 90.0% | 75.3% |

Class weighting caught more trash but also misclassified more recyclable items.

`MobileNetV2` `FastAPI` `Ollama`

[Source code](https://github.com/Danish-Ali-Mir/waste-sorting-assistant) · [Test results](https://github.com/Danish-Ali-Mir/waste-sorting-assistant/blob/main/results/summary_test.csv)

## Research interests

I’m interested in how glacier melt records could help predict glacial lake outburst floods, and in how to evaluate healthcare models when patient populations change.

[Browse my repositories](https://github.com/Danish-Ali-Mir?tab=repositories)
