# Interactive math, physics and chemistry

[**Open the gallery**](https://khutaba42.github.io/visualizations/)

Change a parameter, see what moves and check the result against the equations. These 13 browser experiments cover waves, probability, geometry, optics and crystal structure.

| [Fourier series](https://khutaba42.github.io/visualizations/public/math/fourier-series/) | [Wave-particle duality](https://khutaba42.github.io/visualizations/public/physics/quantum-wave-particle/) | [Silicon crystal](https://khutaba42.github.io/visualizations/public/chemistry/silicon/) |
| --- | --- | --- |
| [![A Fourier series approaching a step function](public/math/fourier-series/preview.png)](https://khutaba42.github.io/visualizations/public/math/fourier-series/) | [![Photon counts approaching the predicted interference pattern](public/physics/quantum-wave-particle/preview.png)](https://khutaba42.github.io/visualizations/public/physics/quantum-wave-particle/) | [![Four equal bonds around a silicon atom](public/chemistry/silicon/preview.png)](https://khutaba42.github.io/visualizations/public/chemistry/silicon/) |
| Compare **N = 1**, **7** and **35**. Why does the first peak still overshoot the jump? | Start with **Only 30 photons**, then try **5,000 photons**. Where do the dark fringes appear? | Select **One atom** to see its four neighbors. Swap in phosphorus or boron and follow the electrons. |

## More experiments

- [Wave packets](https://khutaba42.github.io/visualizations/public/physics/wave-packet/) · Double the spread of wave numbers and watch the central packet narrow to half its width.
- [Matrix transformations](https://khutaba42.github.io/visualizations/public/math/matrix-transform/) · Select **An eigenvector** to see what happens to its direction under a transformation.
- [Discrete distributions](https://khutaba42.github.io/visualizations/public/math/discrete-distributions/) · Change the probability of success and compare the heights of individual bars.

## Run locally

From the repository root, start a local static server with Python 3.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [the local gallery](http://127.0.0.1:8000/). Some pages load libraries or fonts over the internet.

## Find the code

The [gallery](index.html) reads [public/projects.js](public/projects.js). Each directory under [math](public/math/), [physics](public/physics/) or [chemistry](public/chemistry/) holds a demo and its preview.

For example, the [Fourier page](public/math/fourier-series/index.html) contains the controls, coefficient calculations and graph. The gallery thumbnails are drawn in [previews.html](tools/previews.html) and exported by [previews.mjs](tools/previews.mjs).
