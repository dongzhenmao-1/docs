常规的子集反演：

$$
f(A) = \sum_{B \subseteq A} g(B)
$$

$$
g(A) = \sum_{B \subseteq A} (-1) ^ {|A| - |B|} f(B) = \sum_{C \subseteq A} g(C) \sum_{C \subseteq B \subseteq A} (-1) ^ {|A| - |B|} = g(A)
$$

我们发现，二项式反演，就是对于 $|A| = |B|$ 都有 $f(A) = f(B), \ g(A) = g(B)$ 时，退化为：

$$
f(n) = \sum_{i = 0} ^ {n} \binom{n}{i} g(i)
$$

$$
g(n) = \sum_{i = 0} ^ {n} (-1) ^ {n - i} \binom{n}{i} f(i)
$$

---

对于超集形式：

$$
f(A) = \sum_{A \subseteq B \subseteq \Omega} g(B)
$$


$$
g(A) = \sum_{A \subseteq B \subseteq \Omega} (-1) ^ {|B| - |A|} f(B)
$$


我们也有：

$$
f(n) = \sum_{i = n} ^ {N} \binom{N - n}{i - n} g(i)
$$

$$
g(n) = \sum_{i = n} ^ {N} (-1) ^ {i - n} \binom{N - n}{i - n} f(i)
$$





