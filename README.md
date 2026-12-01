# DAMA
Thinking in the Rectified Latent Manifold: Dual-Anchored Alignment for Robust Remote Sensing Visual Grounding

![IEEE TGRS](https://img.shields.io/badge/IEEE%20TGRS-2026-blue)
![Code Status](https://img.shields.io/badge/Code-Coming_Soon-orange)

[Paper](assets/paper.pdf)

## 📢 Announcement
**DAMA** has been published in **IEEE Transactions on Geoscience and Remote Sensing**.

> **Note on Release:** The code is not public yet. It will be released in this repository.

---

# Overview
![alt text](assets/teaser.png)

Figure 1: Comparison of visual grounding paradigms under joint text and image perturbations. **(a)** Task-specific discriminative models rely on rigid encoders and are fragile under colloquial text and degraded images. **(b)** Standard end-to-end MLLMs keep some textual robustness, while image degradation shifts the visual features. **(c)** A restore-then-understand cascade separates restoration from grounding. **(d)** **DAMA** aligns the latent trajectory with a clean target-level visual reference and a textual structure anchor.

# Framework
![alt text](assets/method.png)

Figure 2: **Overview of the DAMA framework.** **Left:** The MLLM first reasons in a latent interval, then writes the bounding box. Hidden states inside `<DAMA_START>` … `<DAMA_END>` are pulled toward clean target features by Latent Visual Alignment and kept structurally coherent by Textual Space Alignment. **Right:** A lightweight gate activates degradation-specific LoRA experts.

# Motivation
![alt text](assets/alignment.png)

Figure 3: Layer-10 hidden states, 300 samples per distribution. **(a)** Before alignment, salt-and-pepper features drift away from the clean distribution. **(b)** After DAMA, perturbed states overlap the clean manifold. **(c)(d)** LVA pulls intermediate states toward clean target-level visual references.

# Dataset Construction
![alt text](assets/pipeline.png)

Figure 4: Perturbed evaluation pairs. Images receive salt-and-pepper noise, blur, cloud, or compression. Qwen3-14B rewrites each instruction into a naturalistic or persona style. Qwen3-VL-32B rejects pairs whose referring intent has drifted. Training uses degraded images with the original instructions. The jointly perturbed pairs are used for evaluation.

# Introduction
Visual grounding in remote sensing aims to localize the object described by a natural-language instruction. Task-specific discriminative models and generative multimodal large language models work well on clean benchmarks, then drop under real joint perturbations such as clouds, fog, sensor noise, motion blur, and linguistic noise. These perturbations shift hidden states off the clean distribution and break text–visual alignment.

**DAMA** (dual-anchored manifold alignment) carries image content as latent semantic expressions, so low-level enhancement and high-level grounding share one reasoning trajectory. Latent Visual Alignment matches the latent span to clean target-level visual features. Textual Space Alignment keeps that span structurally coherent. Training has two stages: dual-anchored supervised fine-tuning, then outcome-driven reinforcement learning with LE-GRPO. The backbone is Qwen2.5-VL-3B with LoRA rank 32.

Experiments on VRSBench-Ref and DIOR-RSVG show that this 3B model improves robustness under joint image and text perturbations and stays competitive with task-specific grounding methods in the perturbed settings. On clean images, CSDNet remains stronger.

# Results
Accuracy is the percentage of boxes above IoU 0.4. Each image corruption is crossed with naturalistic text and persona text. The table reports the clean score and the average over salt-and-pepper, blur, cloud, and compression. **Bold** marks the best average in that perturbed column. FT means the baseline was fine-tuned on that benchmark’s training split.

**VRSBench-Ref**

| Method | Clean | Naturalistic avg. | Persona avg. |
| --- | ---: | ---: | ---: |
| GeoChat-FT (7B) | 54.38 | 15.40 | 11.97 |
| LLaVA-1.5-FT (7B) | 53.66 | 15.92 | 12.05 |
| CSDNet | **75.99** | 33.23 | 33.76 |
| Qwen2.5-VL-FT (3B) | 29.83 | 20.15 | 22.27 |
| RemoteShield (8B) | 40.32 | 29.34 | 31.11 |
| DAMA, DA-SFT (3B) | 58.20 | 35.60 | 38.97 |
| DAMA, LE-GRPO (3B) | 60.67 | **36.99** | **39.93** |

**DIOR-RSVG**

| Method | Clean | Naturalistic avg. | Persona avg. |
| --- | ---: | ---: | ---: |
| GeoChat-FT (7B) | 46.12 | 31.94 | 17.70 |
| LLaVA-1.5-FT (7B) | 43.24 | 25.98 | 6.71 |
| CSDNet | **81.35** | 30.95 | 28.75 |
| Qwen2.5-VL-FT (3B) | 40.51 | 29.99 | 27.83 |
| RemoteShield (8B) | 45.38 | 30.60 | 26.89 |
| DAMA, DA-SFT (3B) | 52.45 | 32.64 | 30.78 |
| DAMA, LE-GRPO (3B) | 54.88 | **33.83** | **32.01** |

# Qualitative Results
![alt text](assets/qual-vrs.jpg)

Figure 5: VRSBench-Ref. Green boxes are ground truth. Other colors are predictions. Instructions use naturalistic text perturbations. From top to bottom the corruptions are atmospheric blur, synthetic cloud cover, and salt-and-pepper noise.

![alt text](assets/qual-dior.jpg)

Figure 6: DIOR-RSVG under naturalistic text perturbations. Green boxes are ground truth. Other colors are predictions.

# To Do List
1. Release the training and inference code of DAMA

# Reference
```
@article{zou2026dama,
  title={Thinking in the Rectified Latent Manifold: Dual-Anchored Alignment for Robust Remote Sensing Visual Grounding},
  author={Zou, Zhentao and Zhou, Yue and Fu, Jia and Chen, Chaofeng and Jiang, Xue and Liu, Xingzhao},
  journal={IEEE Transactions on Geoscience and Remote Sensing},
  year={2026},
  publisher={IEEE}
}
```
