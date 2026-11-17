干嘛。






---

$$
\large\text{T1}
$$

$25^\circ\text{C}$ 时，向分别盛有足量 $\text{CaCO}_3$ 悬浊液和 $\text{Ag}_2\text{CO}_3$ 悬浊液的两份体系中通入 $\text{CO}_2$，并通过加入 $\text{NaOH}$ 或 $\text{HCl}$ 调节溶液 $\text{pH}$（忽略溶液体积变化，且实验中不产生 $\text{AgOH}$ 沉淀），控制两体系中均始终维持 $c(\text{H}_2\text{CO}_3) = 1.0 \times 10^{-5}\ \text{mol}\cdot\text{L}^{-1}$。

测得溶液中各微粒平衡浓度的负对数 $-\lg c$ 与 $\text{pH}$ 的关系如下图所示（已知 $\lg 2 \approx 0.3$）：

![](image/precipitate_dissolution/T1.svg)

下列说法正确的是：

$\text{A}.$ $25^\circ\text{C}$ 时，反应 $\text{CaCO}_3(\text{s}) + 2\text{Ag}^+(\text{aq}) \rightleftharpoons \text{Ag}_2\text{CO}_3(\text{s}) + \text{Ca}^{2+}(\text{aq})$ 的平衡常数 $K = 2.0 \times 10^{-3}$

$\text{B.}$ 向浓度均为 $1.0 \times 10^{-4}\ \text{mol}\cdot\text{L}^{-1}$ 的 $\text{Ca(NO}_3)_2$ 和 $\text{AgNO}_3$ 混合溶液中通入 $\text{CO}_2$ 并缓慢增大 $\text{pH}$（维持 $c(\text{H}_2\text{CO}_3) = 1.0 \times 10^{-5}\ \text{mol}\cdot\text{L}^{-1}$），$\text{Ag}_2\text{CO}_3$ 先于 $\text{CaCO}_3$ 析出

$\text{C.}$ 在 $\text{CaCO}_3$ 悬浊液调节至 $\text{pH} = 8.75$ 时，溶液中一定满足 $c(\text{Na}^+) > c(\text{Cl}^-)$

$\text{D.}$ 在 $\text{pH} = 8.5$ 时，若某溶液中 $c(\text{Ca}^{2+}) = c(\text{Ag}^+) = 10^{-3.5}\ \text{mol}\cdot\text{L}^{-1}$ 且维持 $c(\text{H}_2\text{CO}_3) = 1.0 \times 10^{-5}\ \text{mol}\cdot\text{L}^{-1}$，则 $\text{CaCO}_3$ 和 $\text{Ag}_2\text{CO}_3$ 均能析出


::: details 解法

答案：$\mathrm{C}$。

首先按照刚刚讲的列出四条式子：

$$
\begin{aligned}

\mathrm{pHCO_3^-} &= \mathrm{pH_2CO_3} + \mathrm{pK_{a1}} - \mathrm{pH} \\

\mathrm{pCO_3 ^ {2-}} &= \mathrm{pH_2CO_3} + \mathrm{pK_{a1}} + \mathrm{pK_{a2}}- \mathrm{2pH} \\

\end{aligned}

$$

以及：

$$
\begin{aligned}

\mathrm{pCa^{2+}} &= \mathrm{pK_{sp}(CaCO_3)} - \mathrm{pCO_3^{2-}} = C_0 + 2\mathrm{pH}  \\

\mathrm{pAg^{+}} &= \frac{1}{2}(\mathrm{pK_{sp}(Ag_2CO_3)} - \mathrm{pCO_3^{2-}}) = C_1 + \mathrm{pH}  

\end{aligned}

$$

直接看出四个斜率，于是我们知道：
$$
\mathrm{pHCO_3^-}: L_1 \qquad \mathrm{pCO_3^{2-}} :L_2 \qquad \mathrm{pCa^{2+}}:L_3 \qquad \mathrm{pAg^{+}} : L_4
$$

做一次之后就知道了，以后不用这样分析啦，像这种 $2$ 的陡峭程度会比 $1$ 的小。

然后我们知道 $\mathrm{pH_2CO_3} \equiv 5.0 $，接下来，套用公式，带入点图中的点，得到常数：

$$
a: \mathrm{pK_{a1}} = 6.4 \qquad d:\mathrm{pK_{a2}} = 10.3 
$$

$$
 c:\mathrm{pK_{sp}(CaCO_3)} = 8.4 \qquad d:\mathrm{pK_{sp}(Ag_2CO_3)} = 11.1
$$

分析到此结束，开始鉴定四个选项。

先看 $\text{A}$：

$$
\mathrm{pK} = \mathrm{pK_{sp}(CaCO_3)} - \mathrm{pK_{sp}(Ag_2CO_3)} = -2.7 = 0.3 - 3
$$

所以 $\mathrm{K} = 10 ^ {-\mathrm{pK}} = 5 \times 10 ^ 2$。

再看 $\text{B}$：

取水平线 $\mathrm{p}c = 4$，获取他们与 $L_3, L_4$ 的交点，然后分别过交点做竖直线，分别记为 $L_A, L_B$，观察一下他们和 $L_2$ 的交点，然后就发现 $L_3 \cap L_A$ 的 $y$ 坐标比 $L_3 \cap L_B$ 大，代表浓度 $Ca^{2+}$ 更低就沉淀。

再看 $\text{C}$：

溶液中有什么离子？

$$
\mathrm{Ca^{2+}} \qquad \mathrm{CO_3}^{2-}\qquad \mathrm{H}^{+} \qquad \mathrm{OH}^{-} \qquad \mathrm{Na}^{+}\qquad \mathrm{Cl}^{-}
$$

$\mathrm{pH}^{+},\ \mathrm{pOH}^{-}$ 可以通过 $\mathrm{pH}$ 求出，前面两个都有关于 $\mathrm{pH}$ 的表达式，后面两个通过电荷守恒就做完了。


再看 $\text{D}$：

老样子，浓度越往下越大，在线下代表沉淀，在线上代表未饱和。

做 $y = 3.5$ 的线，交上这两个阳离子然后做竖直线，发现 $\mathrm{Ca^{2+}}$ 的交点在其下面，$\mathrm{Ag^{+}}$ 的交点在其上面，所以自能沉淀 $\mathrm{Ca^{2+}}$。


:::




---
