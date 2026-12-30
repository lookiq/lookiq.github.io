#!/usr/bin/env python3
"""Guard: every static SAVE badge / struck was-price in guide/blog/root HTML
must match js/data.js (source of truth). Exits 1 on any mismatch.

History: the old pipeline fabricated was-prices as price*1.35 ("SAVE 26%").
PR #303 cleaned data.js; the 2026-12-18 sweep cleaned static guide cards.
Guide cards are hand/agent-written (no generator), so run this before
merging any guide change:  python3 automation/check_wasprice.py
"""
import glob, re, sys

data = open('js/data.js', encoding='utf-8').read()
products = {}
for block in re.findall(r'\{\s*\n\s*id: "([^"]+)",(.*?)\n  \}', data, re.S):
    pid, body = block
    asin = re.search(r'asin: "([A-Z0-9]{10})"', body)
    price = re.search(r'\n    price: ([\d.]+),', body)
    orig = re.search(r'\n    originalPrice: ([\d.]+),', body)
    if price:
        products[pid] = dict(asin=asin.group(1) if asin else None,
                             price=float(price.group(1)),
                             orig=float(orig.group(1)) if orig else None)
by_asin = {p['asin']: p for p in products.values() if p['asin']}

PRICE_RE = re.compile(r'<div class="pr">\$([\d.,]+) <s>\$([\d.,]+)</s> '
                      r'<span class="off">SAVE (\d+)%</span></div>')
errors = []
for f in sorted(glob.glob('**/*.html', recursive=True)):
    if f.startswith('products/'):
        continue
    s = open(f, encoding='utf-8', errors='ignore').read()
    bounds = [b.start() for b in re.finditer(r'<div class="v5-pick(?:"| )', s)]
    for m in PRICE_RE.finditer(s):
        price, was, pct = (float(m.group(1).replace(',', '')),
                           float(m.group(2).replace(',', '')), int(m.group(3)))
        prev = [b for b in bounds if b < m.start()]
        nxt = [b for b in bounds if b > m.end()]
        card = s[prev[-1]:nxt[0] if nxt else len(s)] if prev else ''
        prod = next((by_asin[a] for a in re.findall(r'amazon\.com/dp/([A-Z0-9]{10})', card)
                     if a in by_asin), None)
        if prod is None:
            prod = next((products[i] for i in re.findall(r'products/([a-z0-9\-]+)', card)
                         if i in products), None)
        if prod is None or not prod['orig'] or prod['orig'] <= prod['price']:
            errors.append(f"{f}: unverified badge ${price} <s>${was}</s> SAVE {pct}%")
        elif (abs(price - prod['price']) > 0.005 or abs(was - prod['orig']) > 0.005
              or pct != round((1 - prod['price'] / prod['orig']) * 100)):
            errors.append(f"{f}: badge ${price}/${was}/{pct}% != data.js "
                          f"${prod['price']}/${prod['orig']}")

# PDP price blocks must match data.js too (added 2026-12-30 Iswee bug:
# $134.99 $134.99 Save 20% slipped past because products/ was skipped)
for f in sorted(glob.glob('products/*.html')):
    slug = f[len('products/'):-len('.html')]
    if slug == 'index' or slug not in products:
        continue
    s = open(f, encoding='utf-8', errors='ignore').read()
    m = re.search(r'price-value">\$([\d.,]+)</span>\s*'
                  r'(?:<span class="price-original-val">\$([\d.,]+)</span>)?\s*'
                  r'(?:<span class="product-page-discount">Save (\d+)%</span>)?', s)
    if not m:
        errors.append(f"{f}: no PDP price block")
        continue
    price = float(m.group(1).replace(',', ''))
    was = float(m.group(2).replace(',', '')) if m.group(2) else None
    pct = int(m.group(3)) if m.group(3) else None
    prod = products[slug]
    if was is not None and was <= price:
        errors.append(f"{f}: was ${was} <= price ${price} (Save {pct}%)")
    if pct is not None and (was is None or pct != round((1 - price / was) * 100)):
        errors.append(f"{f}: Save {pct}% mismatch ${price}/${was}")
    if abs(price - prod['price']) > 0.005:
        errors.append(f"{f}: PDP price ${price} != data.js ${prod['price']}")
    if (prod['orig'] is None) != (was is None) or \
            (prod['orig'] and was and abs(prod['orig'] - was) > 0.005):
        errors.append(f"{f}: PDP was ${was} != data.js orig ${prod['orig']}")

if errors:
    print('\n'.join(errors))
    sys.exit(1)
print('OK: all static SAVE badges match data.js')
