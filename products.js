---
---
/* الملف ده بيتعمل لوحده من فولدر _data/products. متعدلش هنا.
   المنتجات بتتعدل من لوحة التحكم: https://app.pagescms.org */
const PRODUCTS = [
{% for p in site.data.products %}[{{ p[0] | jsonify }}, {{ p[1] | jsonify }}],
{% endfor %}].sort((a, b) => (a[0] < b[0] ? -1 : 1)).map(p => p[1]);
