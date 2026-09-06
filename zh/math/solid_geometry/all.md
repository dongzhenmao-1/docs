::: details info
本文纯给新高一看的，本文的证明部分纯 "手写"，由 3.1p 识别并转录为此文的证明部分。
:::

---
我们定义平面为一个点的集合，且对于集合中任意两个点的连线所包含的点都属于此平面。通常来说，我们用三个平面上的点或一个希腊字母表示平面，如平面 $ABC$ 和平面 $\alpha$。

下文中简称平面为 $\text{pl.}$，如平面 $ABC$ 为 $\text{pl.}ABC$。若 $l$ 在 $\text{pl.}\alpha$ 内，我们记为 $l \subset \alpha$。同理，若点在面内，我们记为 $P\in\text{pl.}\alpha$。
 

---

$\text{Ax1}$：不共线的三点确定一个平面（存在且唯一）。

$\text{Ax2}$：直线 $l$ 上若有两点在 $\text{pl.}\alpha$ 内，则 $l \subset \alpha$。

$\text{Ax3}$：如果两个不重合的平面有一个公共点，则它们有且仅有一条过其的公共直线。

$\text{Ax4}$：平行于同一条直线的两直线平行。

---

一些直接的推论：

$\text{Th1}$：一条直线 $l$ 和 $P\not\in l$ 确定唯一 $\text{pl.}\alpha$。

$\text{Th2}$：相交直线 $a,b$ 确定唯一 $\text{pl.}\alpha$。

$\text{Th3}$：平行直线 $a,b$ 确定唯一 $\text{pl.}\alpha$。

---


我们定义异面直线为不同时在任意一个平面内的两条直线为异面直线，同时定义一些位置关系：
- 直线与平面相交，意味着只有一个公共点。
- 直线与平面平行，意味着无公共点。
- 直线在平面内，意味着有无数个公共点。

还有平面与平面的：

- 两平面平行，意味着无公共点。
- 两平面相交，意味着有且仅有一条公共直线。

---

$\text{Th4}$：若 $l \subset \alpha,\ m \cap \alpha = P,\ P \notin l$，则 $l$ 与 $m$ 异面。

::: details 证明
考虑反证法：假设 $l$ 与 $m$ 共面，则它们可确定一个唯一的 $\text{pl.}\beta$。

因为 $m \subset \beta$ 且 $m \cap \alpha = P$，所以 $P \in \text{pl.}\beta$。

同时，因为 $l \subset \beta$，且 $l \subset \alpha$，由 $\text{Ax3}$ 可知 $\alpha \cap \beta = l$。

因为 $P \in \text{pl.}\alpha$ 且 $P \in \text{pl.}\beta$，所以 $P \in \alpha \cap \beta$，即 $P \in l$。这与已知条件 $P \notin l$ 矛盾。故假设不成立，即 $l$ 与 $m$ 异面。
:::


---


$\text{Th5}$：若 $m\subset \alpha,\ l \not \subset \alpha,\ m\parallel l$，则 $l\parallel\alpha$。

::: details 证明
考虑反证法：若 $l$ 与 $\alpha$ 不平行，则它们必相交，设 $l \cap \alpha = P$。

因为 $l \parallel m$，所以 $P \notin m$。

过点 $P$ 在 $\text{pl.}\alpha$ 内作直线 $t \parallel m$，根据 $\text{Ax4}$ 可得 $t \parallel l$。

但此时 $l$ 与 $t$ 相交于点 $P$（即 $l \cap t = P$），这与 $t \parallel l$ 矛盾，故假设不成立。因此 $l \parallel \alpha$。
:::


---


$\text{Th6}$：若 $l \parallel \alpha,\ l \subset \beta,\ \alpha \cap \beta = m$，则 $l \parallel m$。

::: details 证明
考虑反证法：若 $m$ 不平行于 $l$，因为 $l, m \subset \beta$（共面），所以它们在 $\text{pl.}\beta$ 内必相交，设交点为 $P$，即 $l \cap m = P$。

因为 $l \parallel \alpha$，所以直线 $l$ 上的任意点都在 $\text{pl.}\alpha$ 外，故 $P \notin \text{pl.}\alpha$。

但同时，因为 $P \in m$ 且 $m \subset \alpha$，所以 $P \in \text{pl.}\alpha$，这产生了矛盾，故假设不成立。因此 $l \parallel m$。
:::


---


$\text{Th7}$：若 $l, m \subset \alpha,\ l \cap m = P,\ l \parallel \beta,\ m \parallel \beta$，则 $\alpha \parallel \beta$。

::: details 证明
考虑反证法：若 $\text{pl.}\alpha$ 与 $\text{pl.}\beta$ 不平行，设它们相交，交线为 $t$，即 $\alpha \cap \beta = t$。

由于 $l \parallel \beta$ 且 $l \subset \alpha$，由 $\text{Th6}$（线面平行性质）可得 $t \parallel l$。
同理，由于 $m \parallel \beta$ 且 $m \subset \alpha$，可得 $t \parallel m$。

根据 $\text{Ax4}$，由 $t \parallel l$ 且 $t \parallel m$ 可推出 $l \parallel m$。

这与已知条件 $l$ 与 $m$ 相交于点 $P$ 矛盾，故假设不成立。因此 $\alpha \parallel \beta$。
:::


---


$\text{Th8}$：若 $\alpha \parallel \beta,\ \theta \cap \alpha = l,\ \theta \cap \beta = m$，则 $l \parallel m$。

::: details 证明
考虑反证法：若 $l$ 不平行于 $m$，因为 $l, m \subset \theta$（共面），所以它们在 $\text{pl.}\theta$ 内必相交，设交点为 $P$，即 $l \cap m = P$。

因为 $P \in l$ 且 $l \subset \alpha$，所以 $P \in \text{pl.}\alpha$。
因为 $P \in m$ 且 $m \subset \beta$，所以 $P \in \text{pl.}\beta$。

由此得出 $P$ 为平面 $\alpha$ 与 $\beta$ 的公共点，这与已知 $\alpha \parallel \beta$（两平面无公共点）矛盾，故假设不成立。因此 $l \parallel m$。
:::


---


$\text{Th9}$：过一点垂直于平面的直线有且仅有一条。

::: details 证明
（利用反证法直观验证）：
假设过点 $P$ 可以引出两条不同的直线 $a, b$ 同时垂直于 $\text{pl.}\alpha$。
设 $a \cap \alpha = A$，$b \cap \alpha = B$，连接 $AB$。

在三角形 $PAB$ 中，因为 $a \perp \alpha$ 且 $b \perp \alpha$，所以 $PA \perp AB$ 且 $PB \perp AB$。
这表明 $\triangle PAB$ 中有两个内角为 $90^\circ$，其内角和必然大于 $180^\circ$，在欧氏几何中这不成立，故过一点垂直于平面的直线唯一。
:::


---jinrong


$\text{Th10}$：若 $l \perp m,\ l \perp n$，且 $m, n \subset \alpha,\ m \cap n = O$，则 $l \perp \alpha$。（线面垂直判定）

::: details 证明
在直线 $l$ 上取关于平面交点 $O$ 对称的两点 $P$ 和 $P'$。

在 $\text{pl.}\alpha$ 内任作一条过点 $O$ 的直线 $g$，并作一条不通过 $O$ 但与 $m, n, g$ 分别交于 $A, B, C$ 的直线。

根据垂直平分线的性质，我们有：
$$PA = P'A, \quad PB = P'B$$

因为 $AB$ 为公共边，所以 $\triangle PAB \cong \triangle P'AB$，从而可得 $\angle PAB = \angle P'AB$。

接着，因为 $AC$ 为公共边，所以 $\triangle PAC \cong \triangle P'AC$，从而可得 $PC = P'C$。

最后，在 $\triangle POC$ 与 $\triangle P'OC$ 中，因为 $OP = OP'$，$PC = P'C$，且 $OC$ 是公共边，所以 $\triangle POC \cong \triangle P'OC$。

由此可得 $\angle POC = \angle P'OC = 90^\circ$，即 $PO \perp CO$。因为 $g$ 是平面内的任意一条直线，故 $l \perp \alpha$。
:::


---


$\text{Th11}$：若 $l \perp \alpha,\ m \perp \alpha$，则 $l \parallel m$。

::: details 证明
（1）**首先， $l$ 与 $m$ 不可能相交**：
若 $l$ 与 $m$ 相交，则意味着过同一个点可以引出两条不同的直线同时垂直于 $\text{pl.}\alpha$，这与 $\text{Th9}$ 矛盾。

（2）**再证明平行**：
过直线 $m$ 与平面 $\alpha$ 的交点在空间中作一条直线 $u \parallel l$。

因为 $l \perp \alpha$ 且 $u \parallel l$，由线面垂直的性质易得 $u \perp \alpha$。

此时在同一点上，同时有 $m \perp \alpha$ 且 $u \perp \alpha$。根据过一点垂直于平面的直线唯一性定理（$\text{Th9}$），直线 $m$ 必然与辅助线 $u$ 重合。

因为 $l \parallel u$，所以 $l \parallel m$。
:::