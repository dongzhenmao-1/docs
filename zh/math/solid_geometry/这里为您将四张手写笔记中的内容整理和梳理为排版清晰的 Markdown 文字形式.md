这里为您将四张手写笔记中的内容整理和梳理为排版清晰的 Markdown 文字形式，其中数学符号已转换为了标准的 LaTeX 格式，以便于您阅读和复习。

---

# 立体几何基础笔记整理

## 第一页：平面与空间线面关系基础

### **定义：平面**

* **1. 公理**：不共线的三点确定一个平面（存在且唯一）。
  $$\text{若 } A, B, C \text{ 不共线} \Rightarrow \text{确定唯一平面 } \alpha$$
* **2. 公理**：直线上两点在平面 $\alpha$ 内，则整条直线都在 $\alpha$ 内。
  $$\text{若 } A \in l, B \in l \text{ 且 } A \in \alpha, B \in \alpha \Rightarrow l \subset \alpha$$
* **3. 公理**：如果两个不重合的平面 $\alpha$ 与 $\beta$ 有一个公共点 $P$，则它们有且仅有一条过点 $P$ 的公共直线。
  $$\text{若 } P \in \alpha \text{ 且 } P \in \beta \Rightarrow \alpha \cap \beta = l \text{ 且 } P \in l$$

---

### **推论定理（确定平面的其他条件）**

* **4. 推论定理**：一条直线和直线外一点确定一个平面。
* **5. 定理**：两条相交直线确定一个平面。
* **6. 定理**：两条平行直线确定一个平面。

---

### **相关定义**

* **异面直线**：不同在**任意**一个平面内的两条直线为**异面直线**。
* **直线与平面的位置关系**：
  * **相交**：直线与平面相交，意味着**只有一个**公共点。
  * **平行**：直线与平面平行，意味着**无**公共点。
  * **在平面内**：直线在平面内，意味着有**无数个**公共点。
* **平面与平面的位置关系**：
  * **平行**：两平面平行，意味着**无**公共点。
  * **相交**：两平面相交，意味着**有且仅有一条**公共直线。

---

### **7. 定理（异面直线判定定理）**

* **已知 (State)**：$l \subset \alpha$，$m \cap \alpha = P$，且 $P \notin l \Rightarrow l$ 与 $m$ 异面。
* **证明 (Proof)**：
  1. 采用反证法：假设 $l$ 与 $m$ 共面，则它们确定一个平面 $\beta$。
  2. 因为 $l \subset \beta$ 且 $m \subset \beta$，又已知 $m \cap \alpha = P$，故 $P \in m \Rightarrow P \in \beta$。
  3. 因为 $l \subset \alpha$ 且 $l \subset \beta$，所以 $l$ 为平面 $\alpha$ 与 $\beta$ 的交线，即 $l = \beta \cap \alpha$。
  4. 此时，因为 $P \in \alpha$ 且 $P \in \beta$，所以必有 $P \in \beta \cap \alpha$。
  5. 由此得出 $P \in l$，这与已知条件 $P \notin l$ 矛盾，故假设不成立。
  6. 因此，$l$ 与 $m$ 异面。

---

## 第二页：平行关系判定与性质

* **8. 公理（平行线的传递性）**：
  $$l \parallel m, a \parallel m \Rightarrow l \parallel a$$

---

### **9. 定理（线面平行的判定定理）**

* **内容**：$m \subset \alpha$，$l \not\subset \alpha$，$m \parallel l \Rightarrow l \parallel \alpha$。
* **证明**：
  1. 采用反证法：若 $l$ 与 $\alpha$ 不平行，则它们必相交，设交点为 $P$，即 $l \cap \alpha = P$。
  2. 因为 $l \parallel m$，所以交点 $P \notin m$。
  3. 在平面 $\alpha$ 内，过点 $P$ 作直线 $t \parallel m$。根据公理 8 的传递性，可得 $t \parallel l$。
  4. 此时，在平面内 $l$ 与 $t$ 相交于点 $P$（即 $l \cap t = P$），这与 $t \parallel l$ 矛盾，故假设不成立。
  5. 因此，$l \parallel \alpha$。

---

### **10. 定理（线面平行的性质定理）**

* **内容**：$l \parallel \alpha$，$l \subset \beta$，$\alpha \cap \beta = m \Rightarrow l \parallel m$。
* **证明**：
  1. 采用反证法：若 $m$ 不平行于 $l$。由于 $l \subset \beta$ 且 $m \subset \beta$，两线共面，则它们必然相交，设交点为 $P$，即 $l \cap m = P$。
  2. 因为 $l \parallel \alpha$，所以直线 $l$ 上的任意点都在 $\alpha$ 外，故 $P \notin \alpha$。
  3. 另一方面，因为 $P \in m$ 且 $m \subset \alpha$，所以 $P \in \alpha$，这产生了矛盾，故假设不成立。
  4. 因此，$l \parallel m$。

---

* **定义**：若平面 $\alpha$ 与 $\beta$ 无公共点（$\alpha \cap \beta = \emptyset$），则称两平面平行（$\alpha \parallel \beta$）。

---

### **11. 定理（面面平行的判定定理）**

* **内容**：$l, m \subset \alpha$，$l \cap m = P$，$l \parallel \beta$，$m \parallel \beta \Rightarrow \alpha \parallel \beta$。
* **证明**：
  1. 采用反证法：若 $\alpha$ 与 $\beta$ 不平行，则它们相交，设交线为 $t$，即 $\alpha \cap \beta = t$。
  2. 由定理 10（线面平行性质）可得，$t \parallel l$ 且 $t \parallel m$。
  3. 根据平行传递性，可推出 $l \parallel m$。
  4. 这与已知条件 $l, m$ 相交于 $P$ 矛盾，故假设不成立。
  5. 因此，$\alpha \parallel \beta$。

---

### **12. 定理（面面平行的性质定理）**

* **内容**：$\alpha \parallel \beta$，$\theta \cap \alpha = l$，$\theta \cap \beta = m \Rightarrow l \parallel m$。
* **证明**：
  1. 采用反证法：若 $l$ 不平行于 $m$，由于 $l \subset \theta$ 且 $m \subset \theta$，两线在同一平面内，则它们必相交，设交点为 $P$，即 $l \cap m = P$。
  2. 因为 $P \in l$ 且 $l \subset \alpha \Rightarrow P \in \alpha$。
  3. 因为 $P \in m$ 且 $m \subset \beta \Rightarrow P \in \beta$。
  4. 由此得出 $P$ 是 $\alpha$ 与 $\beta$ 的公共点，这与已知 $\alpha \parallel \beta$（无公共点）矛盾，故假设不成立。
  5. 因此，$l \parallel m$。

---

## 第三页：垂直关系基础

### **定理 13**

* **内容**：过一点垂直于平面的直线有且仅有一条。
* **证明思路**：
  * 不妨过点 $P$ 在平面 $\alpha$ 内引出两条相交直线 $t, m \subset \alpha$。假设存在两条不同的垂线，则会推导出不满足空间几何唯一性的矛盾。

---

## 第四页：线面垂直判定与性质

### **定理 14（线面垂直的判定定理）**

* **内容**：$l \perp m$，$l \perp n$，且 $m, n \subset \alpha$，$m \cap n = O \Rightarrow l \perp \alpha$。
* **证明思路**：
  1. 设直线 $l$ 与平面 $\alpha$ 交于点 $O$，在 $l$ 上取关于 $O$ 对称的两点 $P$ 和 $P'$。
  2. 在平面内作一条过 $O$ 的任意直线 $g$，并作一条不通过 $O$ 但与 $m, n, g$ 分别交于 $A, B, C$ 的直线。
  3. 我们知道：$PA = P'A$，$PB = P'B$，且 $AB = AB$。
  4. $\therefore \triangle PAB \cong \triangle P'AB \Rightarrow \angle PAB = \angle P'AB$。
  5. $\therefore \triangle PAC \cong \triangle P'AC \Rightarrow PC = P'C$。
  6. 又 $\because OC = OC$ 且 $OP = OP'$。
  7. $\therefore \triangle POC \cong \triangle P'OC \Rightarrow \angle POC = \angle P'OC = 90^\circ$。
  8. 即 $PO \perp CO$，由于 $g$ 是任意的，得 $l \perp \alpha$。

---

### **定理 15**

* **内容**：$l \perp \alpha$，$m \perp \alpha \Rightarrow l \parallel m$。
* **证明思路**：
  1. **首先证明 $l$ 与 $m$ 不可能相交**：
     * 若 $l$ 与 $m$ 相交，则相当于过同一点有两条直线同时垂直于同一个平面 $\alpha$，这与定理 13（过一点垂直于平面的直线有且仅有一条）冲突，因此 $l$ 与 $m$ 绝不相交。
  2. **证明两线平行**：
     * 通过“作辅助平行线法”：过 $m$ 与平面 $\alpha$ 的交点作一条与 $l$ 平行的辅助线 $u$。
     * 因为 $l \parallel u$ 且 $l \perp \alpha$，可得 $u \perp \alpha$。
     * 此时在同一点上，已知 $m \perp \alpha$ 且证明了 $u \perp \alpha$，由唯一性定理，直线 $m$ 与辅助线 $u$ 必须重合。
     * 从而证明 $l \parallel m$。