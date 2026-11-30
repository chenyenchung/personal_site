---
# Optional figure: add a `featured.png` or `featured.jpg` file in this folder
# and set `image_alt` / `image_caption` below to display it above the write-up.
# image_alt: ""
# image_caption: ""
---

**Question.** Single-cell atlases routinely reveal hundreds of molecularly distinct cell types, yet experimental genetics still depends on finding minimal combinations of binary markers that uniquely target a cell type in vivo. How can we predict marker combinations directly from single-cell data in a way that stays robust across clustering resolutions and developmental stages?

**What we found.** Starting in the developing *Drosophila* optic lobe, we built a predictive framework to identify marker pairs for split-GAL4 and Flp-out genetic reagents and validated those drivers across developmental stages. To handle datasets with mixed clusters or uncertain clustering boundaries, we generalized the method in [scMarco](https://github.com/chenyenchung/scMarco) ([web app](https://apps.ycdavidchen.com/scMarco/)), using a constrained mixture model at the single-cell level so marker combinations can be selected and compared across resolutions.

**What's open.** Extending combinatorial targeting beyond binary expression—integrating chromatin accessibility, enhancer activity, and temporal dynamics—to design reliable genetic access across tissues and model systems.
