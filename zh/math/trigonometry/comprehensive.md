三角函数。

---


$\text{P1}$ 已知 $\cos(a + b) = \cos a + \cos b$，求 $(\cos a)_{\max}$。

::: details 解法1

首先拆开化简：$\sin b \sin a + (1 - \cos b) \cos a = -\cos b$。

合一：$2\sin\dfrac{b}{2}\sin\left(a + \dfrac{b}{2}\right) = -\cos b$。

然后由于解是对称的，那我可以转化成什么时候有解，也就是说，看看 $(\cos b)_{\max}$。

然后转化为 $b$ 满足 $\left|\dfrac{\cos b}{\sin\frac{b}{2}}\right| \le 2$，即 $\left|\dfrac{\cos b}{\sqrt{1 - \cos b}}\right| \le \sqrt 2$。

得到答案：$\sqrt 3 - 1$。

:::

::: details 解法2

做 $\color{red}\text{P1.1}$ 就会了😸。

:::




---

$\color{red}\text{P1.1}$ 已知 $\Delta ABC$ 满足 $3\cos A + 2\cos B = 6\cos C$，求 $(\cos C)_{\max}$

::: details 解法

先拆开：

$(2\sin C)\sin A + (3 - 2\cos C)\cos A = 6\cos C$

然后柯西：

$(6\cos C)^2 \le (2\sin C)^2 + (3 - 2\cos C)$

解得：$\cos C = \dfrac{\sqrt {14} - 1}{6}$。

请注意考试时写检验。

这道题目使用判别式法也可以做，使用余弦定理消去一项，然后得到：

$\Delta = (t ^ 2 - 1)(36t^2 + 12t - 13)$。

然后做完了。（话说没有人觉得 \frac 很神圣吗，\dfrac 太大了，\frac 太小了）。

:::

