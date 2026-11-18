沉淀溶解与反应平衡总讲，本文是对一无所有速通来的，想要详细的自己看课本。


---

与常识不同的是，沉淀也可以溶解，只是溶解程度的不一样，一般而言对于溶液中的沉淀 $A_aB_b$，我们有，其中 $c$ 是浓度：

$$
K_{sp} = c^a(\mathrm{A^{b+}}) c^b(\mathrm{B^{a-}})
$$

对于一些本身就在水中能溶解的物质，即弱电解质 $A_aB_b$，我们有：

$$
K_a = \dfrac{c^a(\mathrm{A^{b+}}) c^b(\mathrm{B^{a-}})}{\mathrm{c(A_aB_b)}}
$$

常见的题目中，我们有：

$$
25^\circ \mathrm{C}: \quad K_{w} = c(\mathrm{H^+}) c(\mathrm{OH^-}) = 10 ^ {-14}
$$

对于一个反应，我们称其有反应限度。一般而言，在溶液或者气体中的反应 $a\mathrm{A} + b\mathrm{B} \xrightleftharpoons[]{} c\mathrm{C} + d\mathrm{D}$，我们有（生成物比上反应物，忽略固体或纯液体）：


$$
K = \dfrac{c^c(\mathrm{C}) c^d(\mathrm{D})}{c^a(\mathrm{A}) c^b(\mathrm{B})}
$$

一般而言，上述四个值在温度一定的情况下其是固定的，请注意改变压强不会影响 $K$，非常重要，改变压强只会影响浓度。

上面三条的原理是最后一条，可以用最后一条表示。

---

弱酸弱碱的 $K$ 不是只有一个，以 $\mathrm{H_2CO_3}$ 举例：

$$
K_{a1} = \dfrac{c(\mathrm{H^{+}}) c(\mathrm{HCO_3^{-}})}{c(\mathrm{H_2CO_3})}

\qquad

K_{a2} = \dfrac{c(\mathrm{H^{+}}) c(\mathrm{CO_3^{2-}})}{c(\mathrm{HCO_3^{-}})}
$$

$$
K_a = K_{a1} \times K_{a2}
$$

这个求出中间产物的数值，我们有规律 $K_{a1} \gg K_{a2}$。

对于弱碱，符号是 $K_b$。

---

比较重要的符号是 $\mathrm{p}$，其代表取负对数： $\mathrm{p}c= -\lg c$，把乘除转成加减挺方便的。

$\mathrm{pH}$ 就是这么定义的，如果想表示一些别的东西的浓度，比方说碳酸根，直接 $\mathrm{pCO_3^{2-}}$ 即可。

用 $\mathrm{p}$ 重写以上的公式直接把乘换成加，除换成减就可以了，符号抵消了。

---

好了这就是沉淀溶解和化学平衡的所有内容了。直接开始练习就好了，没有难度梯度，难度比较难，做着做着就会了，想速通做难题这是最简单的办法了，不会的跟着答案做一两题也完全 OK。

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

\mathrm{ pCa^{2+}} &= \mathrm{pK_{sp}(CaCO_3)} - \mathrm{pCO_3^{2-}} = C_0 + 2\mathrm{pH}  \\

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


$$
\large\text{T2}
$$

$25^\circ\text{C}$ 时，草酸（$\text{H}_2\text{C}_2\text{O}_4$）的电离常数为 $K_{a1}=10^{-1.2}$，$K_{a2}=10^{-4.2}$。在分别含有足量 $\text{SrC}_2\text{O}_4$ 固体和 $\text{Ag}_2\text{C}_2\text{O}_4$ 固体的两个饱和溶液中，控制体系中草酸根相关微粒的总浓度始终满足：$c(\text{H}_2\text{C}_2\text{O}_4) + c(\text{HC}_2\text{O}_4^-) + c(\text{C}_2\text{O}_4^{2-}) = 0.1\text{ mol}\cdot\text{L}^{-1}$。

通过滴加浓盐酸或 $\text{NaOH}$ 固体调节溶液的 $\text{pH}$（忽略溶液体积变化及副反应），测得两溶液中金属阳离子浓度的负对数 $\text{pM}$ 与溶液 $\text{pH}$ 的关系如下图所示。

![](image/precipitate_dissolution/T2.svg)


下列说法错误的是：

$\text{A}.$ 曲线 I 表示 $\text{pSr}$ 与 $\text{pH}$ 的关系，且该温度下 $K_{sp}(\text{Ag}_2\text{C}_2\text{O}_4) = 10^{-11.0}$

$\text{B}.$ 当 $\text{pH} = 4.2$ 时，曲线 I 与曲线 II 的纵坐标之差 $\Delta\text{pM} = 0.85$

$\text{C}.$ 在交点 $\text{P}$ 对应的溶液中：$c(\text{C}_2\text{O}_4^{2-}) = 10^{-3.0}\text{ mol}\cdot\text{L}^{-1}$，且微粒浓度满足 $c(\text{H}_2\text{C}_2\text{O}_4) > c(\text{HC}_2\text{O}_4^-) > c(\text{Sr}^{2+})$

$\text{D}.$ 向 $\text{SrC}_2\text{O}_4$ 悬浊液中加入 $\text{AgNO}_3$ 溶液发生反应：$\text{SrC}_2\text{O}_4(\text{s}) + 2\text{Ag}^+(\text{aq}) \xrightleftharpoons[]{} \text{Ag}_2\text{C}_2\text{O}_4(\text{s}) + \text{Sr}^{2+}(\text{aq})$，该反应的平衡常数 $K = 10^4$


::: details 解法



:::

---