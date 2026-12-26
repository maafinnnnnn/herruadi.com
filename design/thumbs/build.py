"""Rebuild the project thumbnails: python3 design/thumbs/build.py [name ...]

Each entry is a small, simplified copy of a real screen, drawn in HTML so it
stays sharp. Labels and numbers come from the original designs; do not invent
new ones. The case study pages keep the original screens.
Needs: pip install playwright pillow, and Chrome.
"""
import asyncio, os, re, sys
from pathlib import Path

HERE = Path(__file__).parent
OUT = HERE.parent.parent / 'src/assets/thumbs'

ICONS = {  # Lucide (ISC licence)
    'check': '<path d="M20 6 9 17l-5-5" />',
    'search': '<path d="m21 21-4.34-4.34" /><circle cx="11" cy="11" r="8" />',
    'chevron-down': '<path d="m6 9 6 6 6-6" />',
    'arrow-left': '<path d="m12 19-7-7 7-7" /><path d="M19 12H5" />',
    'arrow-right': '<path d="M5 12h14" /><path d="m12 5 7 7-7 7" />',
    'chart-column': '<path d="M3 3v16a2 2 0 0 0 2 2h16" /><path d="M18 17V9" /><path d="M13 17V5" /><path d="M8 17v-3" />',
    'chart-line': '<path d="M3 3v16a2 2 0 0 0 2 2h16" /><path d="m19 9-5 5-4-4-3 3" />',
    'chef-hat': '<path d="M10 11v5" /><path d="M14 11v5" /><path d="M6 12.65c0-.457-.316-.844-.727-1.041A4 4 0 0 1 7.52 4.034a1.53 1.53 0 0 0 1.367-.547 4 4 0 0 1 6.225 0 1.53 1.53 0 0 0 1.367.547 4 4 0 0 1 2.248 7.575c-.411.197-.727.584-.727 1.04V19a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2z" /><path d="M6 16h12" />',
    'chevron-right': '<path d="m9 18 6-6-6-6" />',
    'circle-check': '<circle cx="12" cy="12" r="10" /><path d="m16 9-5.5 5.5L8 12" />',
    'clipboard-check': '<rect width="8" height="4" x="8" y="2" rx="1" ry="1" /><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" /><path d="m9 14 2 2 4-4" />',
    'clipboard-list': '<rect width="8" height="4" x="8" y="2" rx="1" ry="1" /><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" /><path d="M12 11h4" /><path d="M12 16h4" /><path d="M8 11h.01" /><path d="M8 16h.01" />',
    'ellipsis-vertical': '<circle cx="12" cy="12" r="1" /><circle cx="12" cy="5" r="1" /><circle cx="12" cy="19" r="1" />',
    'file-plus': '<path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" /><path d="M14 2v5a1 1 0 0 0 1 1h5" /><path d="M9 15h6" /><path d="M12 18v-6" />',
    'gauge': '<path d="m12 14 4-4" /><path d="M3.34 19a10 10 0 1 1 17.32 0" />',
    'heart': '<path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />',
    'house-plus': '<path d="M12.35 21H5a2 2 0 0 1-2-2v-9a2 2 0 0 1 .71-1.53l7-6a2 2 0 0 1 2.58 0l7 6A2 2 0 0 1 21 10v2.35" /><path d="M14.8 12.4a1 1 0 0 0-.8-.4h-4a1 1 0 0 0-1 1v8" /><path d="M15 18h6" /><path d="M18 15v6" />',
    'info': '<circle cx="12" cy="12" r="10" /><path d="M12 16v-4" /><path d="M12 8h.01" />',
    'layers': '<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" /><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" /><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" />',
    'layout-grid': '<rect width="7" height="7" x="3" y="3" rx="1" /><rect width="7" height="7" x="14" y="3" rx="1" /><rect width="7" height="7" x="14" y="14" rx="1" /><rect width="7" height="7" x="3" y="14" rx="1" />',
    'log-out': '<path d="m16 17 5-5-5-5" /><path d="M21 12H9" /><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />',
    'minus': '<path d="M5 12h14" />',
    'plus': '<path d="M5 12h14" /><path d="M12 5v14" />',
    'receipt-text': '<path d="M13 16H8" /><path d="M14 8H8" /><path d="M16 12H8" /><path d="M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z" />',
    'rotate-cw': '<path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" /><path d="M21 3v5h-5" />',
    'settings-2': '<path d="M14 17H5" /><path d="M19 7h-9" /><circle cx="17" cy="17" r="3" /><circle cx="7" cy="7" r="3" />',
    'shapes': '<path d="M8.3 10a.7.7 0 0 1-.626-1.079L11.4 3a.7.7 0 0 1 1.198-.043L16.3 8.9a.7.7 0 0 1-.572 1.1Z" /><rect x="3" y="14" width="7" height="7" rx="1" /><circle cx="17.5" cy="17.5" r="3.5" />',
    'shopping-cart': '<path d="m2.05 2.05 1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18" /><path d="M4.563 5h16.435a1 1 0 0 1 .981 1.204l-1.026 6.226A2 2 0 0 1 18.962 14H6.25" /><circle cx="18" cy="20" r="2" /><circle cx="8" cy="20" r="2" />',
    'trending-up': '<path d="M16 7h6v6" /><path d="m22 7-8.5 8.5-5-5L2 17" />',
    'users': '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><path d="M16 3.128a4 4 0 0 1 0 7.744" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><circle cx="9" cy="7" r="4" />',
    'wheat': '<path d="M2 22 16 8" /><path d="M3.47 12.53 5 11l1.53 1.53a3.5 3.5 0 0 1 0 4.94L5 19l-1.53-1.53a3.5 3.5 0 0 1 0-4.94" /><path d="M7.47 8.53 9 7l1.53 1.53a3.5 3.5 0 0 1 0 4.94L9 15l-1.53-1.53a3.5 3.5 0 0 1 0-4.94" /><path d="M11.47 4.53 13 3l1.53 1.53a3.5 3.5 0 0 1 0 4.94L13 11l-1.53-1.53a3.5 3.5 0 0 1 0-4.94" /><path d="M20 2h2v2a4 4 0 0 1-4 4h-2V6a4 4 0 0 1 4-4" /><path d="M11.47 17.47 13 19l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L5 19l1.53-1.53a3.5 3.5 0 0 1 4.94 0" /><path d="M15.47 13.47 17 15l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L9 15l1.53-1.53a3.5 3.5 0 0 1 4.94 0" /><path d="M19.47 9.47 21 11l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L13 11l1.53-1.53a3.5 3.5 0 0 1 4.94 0" />',
    'wifi': '<path d="M12 20h.01" /><path d="M2 8.82a15 15 0 0 1 20 0" /><path d="M5 12.859a10 10 0 0 1 14 0" /><path d="M8.5 16.429a5 5 0 0 1 7 0" />',
    'x': '<path d="M18 6 6 18" /><path d="m6 6 12 12" />',
}
def ic(name, s=20, w=2, cls='', st=''):
    return f'<svg class="k {cls}" width={s} height={s} viewBox="0 0 24 24" style="stroke-width:{w};{st}">{ICONS[name]}</svg>'

H_LOGO = '<rect x=185 y=102 width=94 height=472 rx=47 /><path d="M232 290H470Q577 290 577 397V527a47.500 47.500 0 0 1-95 0V385H232Z"/><path d="M482 190a47.500 47.500 0 0 1 95 0V306Q540 266 482 262Z"/><circle cx=686 cy=525 r=48 fill=#14cf93 />'

def window(title, address, fav, view, css=''):
    return f'''<div class=win><div class=strip><div class=lights><i></i><i></i><i></i></div>
<div class=tab>{fav}{title}{ic('x', 17, 1.8, 'x')}</div>{ic('plus', 21, 1.8, 'plus')}</div>
<div class=tool>{ic('arrow-left', 23)}{ic('arrow-right', 23, 2, '', 'opacity:.4')}{ic('rotate-cw', 21)}<div class=pill>{ic('settings-2', 20)}{address}</div>{ic('ellipsis-vertical', 22)}</div>
<div class=view>{view}</div></div>'''

def fav(bg, inner, color='#fff'):
    return f'<span class=fav style="background:{bg};color:{color}">{inner}</span>'

THUMBS = {}
def thumb(name):
    def wrap(fn): THUMBS[name] = fn; return fn
    return wrap

@thumb('hoteely')
def hoteely():
    nav = lambda icon, label, on='': f'<div class="nav {on}">{icon}{label}</div>'
    clock = '<circle cx=16 cy=14.6 r=4 /><path d="M16 12.6v2h1.8"/>'
    i = lambda w, p: f'<svg class=k width={w} height=20 viewBox="0 0 {w} 20" style="stroke-width:1.7">{p}</svg>'
    rail = ''.join([
        nav(i(20, '<rect x=2 y=2 width=6.3 height=6.3 rx=1.6 /><rect x=11.7 y=2 width=6.3 height=6.3 rx=1.6 /><rect x=2 y=11.7 width=6.3 height=6.3 rx=1.6 /><rect x=11.7 y=11.7 width=6.3 height=6.3 rx=1.6 />'), 'Dashboard', 'on'),
        nav(i(20, '<rect x=2 y=3.6 width=16 height=14.8 rx=2.4 /><path d="M2.4 8.4H17.6M6 1.6V5M14 1.6V5M9.2 12.2 10.4 11.5V15"/>'), 'Calendar'),
        nav(i(22, '<path d="M9 18.2H4.6A2.2 2.2 0 0 1 2.4 16V5.4A2.2 2.2 0 0 1 4.6 3.2H6M12 3.2h1.4a2.2 2.2 0 0 1 2.2 2.2V8M6 1.6h6v3.4H6zM5.6 9H10M5.6 12.4H8"/>' + clock), 'Reports'),
        nav(i(22, '<path d="M9 18.2H4.6A2.4 2.4 0 0 1 2.2 15.8V6A2.4 2.4 0 0 1 4.6 3.6H14A2.4 2.4 0 0 1 16.4 6V8M2.4 8.2H16M6 1.6V5M12.6 1.6V5"/>' + clock), 'Reservation'),
        nav(i(20, '<path d="M6 18V14M10 18V11M14 18V9M18 18V8"/><circle cx=5.4 cy=5.4 r=4 /><path d="M5.4 3.6V5.6H7"/>'), 'Rate &amp;<br>Availability')])
    door = lambda p: f'<svg class=k width=32 height=28 viewBox="0 0 32 28" style="stroke-width:2.6"><path d="M20 8.4V4.6A3 3 0 0 0 17 1.6H4.6A3 3 0 0 0 1.6 4.6V23.4A3 3 0 0 0 4.6 26.4H17A3 3 0 0 0 20 23.4V19.6{p}"/></svg>'
    tile = lambda bg, c, p, l, n: f'<div class=tile><div class=ic style="background:{bg};color:{c}">{door(p)}</div><div><p>{l}</p><b>{n}</b></div></div>'
    pen = '<svg class=k width=14 height=14 viewBox="0 0 14 14" style="stroke-width:1.4;color:#0f1a4d"><path d="M6 2H2.6A1.4 1.4 0 0 0 1.2 3.4v8a1.4 1.4 0 0 0 1.4 1.4h8A1.4 1.4 0 0 0 12 11.4V8M5 9l.5-2.2L11 1.2l1.8 1.8L7.2 8.5z"/></svg>'
    rows = ''.join(f'<div class=row>{pen}<span>{n}</span><span>{u}</span><b>Arrival</b></div>' for n, u in [('Bernice Kennedy', 'STA(1)'), ('Cynthia Richardson', 'STA(2)'), ('Nettie Shaw', 'DS(1)')])
    css = '''.app{zoom:1.72;display:grid;grid-template-columns:100px 1fr;height:480px;background:#f6f8fc;font-family:Heros;color:#0f1535}
.rail{background:#0b194d;color:#fff;text-align:center;font-size:10.5px;padding-top:10px}.rail>svg{display:block;margin:0 auto 22px}
.nav{height:72px;padding-top:17px;width:72px;margin:0 auto;border-radius:6px}.nav svg{margin:0 auto 7px}.nav.on{background:#303d6a;color:#14cf93}
.top{height:55px;background:#fff;border-bottom:1px solid #eceff5;font-weight:700;font-size:18px;padding:18px 22px}
.main{padding:20px 22px}.date{font-weight:700;font-size:14px;margin-bottom:14px}
.tiles{display:grid;grid-template-columns:1fr 1fr;gap:22px}.tile{background:#fff;border-radius:5px;height:92px;padding:21px;display:flex;gap:15px;align-items:center}
.ic{width:50px;height:50px;border-radius:5px;display:grid;place-items:center}.tile p{font-size:13px;color:#4b5060}.tile b{font-size:26px;line-height:1.2;display:block;margin-top:2px}
.card{background:#fff;border-radius:5px;margin-top:21px;padding:22px 21px}.card h2{font-size:15px}
.tabs{display:flex;gap:4px;margin:14px 0 12px;font-weight:700;font-size:13px;color:#8f93a3}.tabs span{padding:10px 13px;border-radius:5px}.tabs .on{background:#f6f8fc;color:#0f1535}
.row{display:grid;grid-template-columns:22px 1fr 110px 70px;align-items:center;height:47px;font-size:13.5px;color:#4b5060;border-top:1px solid #e9ecf2}.row b{color:#0f1a4d}'''
    return css, window('Hoteely', 'hoteely/dashboard', fav('#0b194d', f'<svg width=17 height=15 viewBox="180 98 560 480" fill=#fff>{H_LOGO}</svg>'), f'''<div class=app>
<div class=rail><svg width=37 height=32 viewBox="180 98 560 480" fill=#fff>{H_LOGO}</svg>{rail}</div>
<div><div class=top>Hoteely Hotel</div><div class=main><div class=date>January 13, 2022</div>
<div class=tiles>{tile('#e2f5f9', '#10aed0', 'M30 14H9M13.6 9.4 9 14l4.6 4.6', 'Number of Arrivals', 12)}{tile('#fce6ef', '#cf0a66', 'M9 14H30M25.4 9.4 30 14l-4.6 4.6', 'Number of Departures', 8)}</div>
<div class=card><h2>Reservation</h2><div class=tabs><span class=on>Arrivals</span><span>Departures</span><span>Stayovers</span></div>{rows}</div></div></div></div>''')

@thumb('ayce')
def ayce():
    n = lambda i, l, on='', b='': f'<div class="n {on}">{ic(i, 16, 1.7)}{l}{f"<em>{b}</em>" if b else ""}</div>'
    g = lambda c, l, k, a, p: f'<div class=g><div class=gh><i style="background:{c}"></i>{l}{ic("info", 14, 1.7)}</div><b style="color:{c}">{k}</b><p><tt>B$ {a}</tt> total CM</p><p><tt>{p}%</tt> of all menu CM</p></div>'
    css = '''.app{zoom:1.5;display:grid;grid-template-columns:186px 1fr;height:480px;font-family:"DM Sans";color:#1c1b1a;font-size:13px}
.side{background:#faf9f6;border-right:1px solid #ecebe7;padding:16px 12px}.logo{color:#f03e3e;font-weight:800;font-size:21px;letter-spacing:-.02em;padding:0 10px;margin-bottom:14px}
.side small{display:block;font-size:10px;letter-spacing:.04em;color:#77746f;padding:0 8px;margin:16px 0 7px}
.n{display:flex;align-items:center;gap:8px;height:32px;padding:0 8px;border-radius:7px;font-weight:500}.n.on{background:#f03e3e;color:#fff}
.n em{margin-left:auto;font-style:normal;background:#f03e3e;color:#fff;font-size:10px;width:17px;height:17px;border-radius:50%;display:grid;place-items:center}
.main{padding:20px 24px}.tabs{display:inline-flex;background:#f3f3f2;border-radius:8px;padding:4px;gap:2px;font-weight:500}.tabs div{display:flex;align-items:center;gap:7px;height:32px;padding:0 14px;border-radius:6px;color:#4c4a47}.tabs .on{background:#1f9d72;color:#fff}
h2{font-size:18px;letter-spacing:-.01em;margin:20px 0 14px}
.gs{display:grid;grid-template-columns:1fr 1fr;gap:14px}.g{border:1px solid #e9e8e5;border-radius:10px;height:138px;padding:14px 15px;font-size:12.5px;color:#8a8783;line-height:1.45;display:flex;flex-direction:column}
.gh{display:flex;align-items:center;gap:8px;font-size:11px;text-transform:uppercase;color:#55524e}.gh i{width:8px;height:8px;border-radius:50%}.gh svg{margin-left:auto;color:#8a8783}
.g b{font-weight:400;font-size:31px;line-height:1;margin:auto 0 7px}.g tt{font-family:"DM Mono";color:#1c1b1a;letter-spacing:-.02em}'''
    return css, window('AYCE', 'ayce/insights/menu-performance', fav('#f03e3e', 'A'), f'''<div class=app><div class=side><div class=logo>AYCE</div><small>MAIN</small>{n('chart-column', 'Insights', 'on')}{n('chart-line', 'POS Sales')}<small>MENU</small>{n('clipboard-list', 'Menu Items')}<small>INVENTORY</small>{n('gauge', 'Stock Overview')}{n('wheat', 'Ingredients', '', 3)}{n('chef-hat', 'Prep Items')}{n('shopping-cart', 'Purchases', '', 2)}</div>
<div class=main><div class=tabs><div>{ic('layout-grid', 14, 1.8)}Overview</div><div class=on>{ic('trending-up', 15, 1.8)}Menu Performance</div><div>{ic('clipboard-check', 14, 1.8)}Variance</div></div>
<h2>Menu items by performance</h2><div class=gs>{g('#3b82f6', 'Profitable, low sales', 2, '170.40', 11)}{g('#1f9d72', 'Top performers', 3, '776.70', 50)}{g('#e5484d', 'Underperforming', 3, '30.30', 2)}{g('#f2711c', 'Popular, low profit', 4, '573.00', 37)}</div></div></div>''')

@thumb('vantagelab')
def vantagelab():
    clip = lambda x, y, w, h: f'<div style="position:relative;overflow:hidden;width:{w}px;height:{h}px"><img src="src/vantage.svg" style="position:absolute;left:{-x}px;top:{-y}px;width:1440px;height:1024px"></div>'
    import math
    def gauge(v, gid):
        def pt(a): r = 36; t = math.radians(a); return 42 + r * math.sin(t), 42 - r * math.cos(t)
        a0, a1 = -150, 150; a = a0 + (a1 - a0) * v / 100
        arc = lambda f, t: 'M%.2f %.2fA36 36 0 %d 1 %.2f %.2f' % (*pt(f), int(t - f > 180), *pt(t))
        return f'<svg width=84 height=84 viewBox="0 0 84 84" fill=none stroke-width=11.5 stroke-linecap=round><defs><linearGradient id={gid} x1=.3 y1=1 x2=.5 y2=0><stop offset=.1 stop-color=#45c6fa /><stop offset=1 stop-color=#ad6cf2 /></linearGradient></defs><path d="{arc(a0, a1)}" stroke=#404040 /><path d="{arc(a0, a)}" stroke="url(#{gid})"/><text x=42 y=48.500 text-anchor=middle fill=#fff font-family="Space Grotesk" font-weight=700 font-size=19 stroke=none>{v}</text></svg>'
    card = lambda t, name, v, l, bg: f'<div class=c><div class=ch><div><b>{t}</b><span>{name}</span></div><em style="background:{bg}">{l}</em></div>{gauge(v, t)}</div>'
    css = '''.app{zoom:1.62;display:grid;grid-template-columns:235px 1fr;height:440px;background:#252525;font-family:"Space Grotesk";color:#fff}
.main{padding:22px 24px}.p{border:1px solid #404040;border-radius:10px}.ph{height:44px;border-bottom:1px solid #404040;display:flex;align-items:center;justify-content:space-between;padding:0 14px 0 17px;font-weight:500;font-size:16px}
.cs{padding:12px;display:grid;gap:12px}.c{position:relative;height:184px;border:1px solid #4b4b4b;border-radius:8px;background:#333}
.ch{display:flex;justify-content:space-between;padding:15px 14px 0 16px}.c b{display:block;font-weight:500;font-size:14px;line-height:18px}.c span{font-size:12.5px;color:#cfcfcf}.c em{font-style:normal;font-weight:500;font-size:12px;height:21px;line-height:20px;padding:0 9px;border-radius:11px}
.c>svg{position:absolute;left:50%;margin-left:-42px;top:68px}'''
    return css, window('Vantage', 'vantage/daily-dose', fav('#252525', '<div style="zoom:.72">' + clip(24, 194, 25, 22) + '</div>'), f'''<div class=app>{clip(0, 0, 235, 440)}<div class=main><div class=p><div class=ph>Fear &amp; Greed Index{clip(1258, 88, 23, 24)}</div><div class=cs>{card('BTC', 'Bitcoin', 35, 'Fear', '#6b3535')}{card('ETH', 'Ethereum', 50, 'Neutral', '#403849')}</div></div></div></div>''')

@thumb('ayce-onboarding')
def onboarding():
    f = lambda l, p: f'<label>{l}<i>*</i></label><div class=in>{p}</div>'
    css = '''.app{zoom:1.42;display:grid;grid-template-columns:1fr 1fr;height:490px;font-family:Inter;color:#101223;font-size:12.5px}
.half{padding:26px 36px;background:#f4f4f5}.half+.half{background:#fff;border-left:1px solid #e4e4e7}.half>p{font-weight:600;font-size:14px;margin-bottom:16px;color:#5b5e68}
.card{background:#fff;border:1px solid #e7e8ec;border-radius:12px;padding:26px}.card h3{font-size:16px;letter-spacing:-.01em}.card small{display:block;font-size:11.5px;color:#6d717d;margin:6px 0 18px;line-height:1.5}
h4{font-size:10px;letter-spacing:.06em;color:#8b8f9a;font-weight:600;margin-bottom:10px}label{display:block;font-weight:600;font-size:12px;margin-bottom:6px}label i{color:#ef4444;font-style:normal;margin-left:2px}
.in{height:35px;border:1px solid #e7e8ec;border-radius:7px;display:flex;align-items:center;padding:0 11px;color:#9a9ea8;margin-bottom:13px}.two{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px}.two label{white-space:nowrap;letter-spacing:-.02em}.two .in{white-space:nowrap;overflow:hidden}
hr{border:0;border-top:1px solid #e7e8ec;margin:6px 0 16px}.opt{display:grid;grid-template-columns:1fr 1fr;gap:8px}.opt div{height:31px;border:1px solid #e7e8ec;border-radius:7px;display:grid;place-items:center;color:#4b4f5b}
.opt .sel{display:flex;gap:6px;align-items:center;justify-content:center;border-color:#ef4444;background:#fff1f1;color:#ef4444;font-weight:500}
.pr{display:flex;justify-content:space-between;font-size:11.5px;color:#8b8f9a;margin-bottom:8px}.pr b{color:#ef4444;font-weight:600}.bar{height:5px;border-radius:3px;background:linear-gradient(90deg,#ef4444 25%,#f0f0f2 0);margin-bottom:22px}
.btn{height:38px;border-radius:7px;background:#ef4444;color:#fff;font-weight:600;display:grid;place-items:center}'''
    return css, window('AYCE', 'ayce/setup', fav('#f03e3e', 'A'), f'''<div class=app><div class=half><p>Before</p><div class=card><h3>Create Restaurant</h3><small>Fill in all the details below to set up your restaurant account.</small><h4>BUSINESS DETAILS</h4>{f('Restaurant Name', 'e.g. The Golden Fork')}{f('Address', '123 Main Street, City, Country')}<div class=two><div>{f('Contact Phone Number', '+65 9123 4567')}</div><div>{f('Contact Email', 'hello@restaurant.com')}</div></div><hr><h4>CUISINE TYPE</h4><div class=opt><div class=sel>{ic('check', 13)}Asian</div>{''.join(f'<div>{x}</div>' for x in ['Western', 'Cafe &amp; Beverages', 'Bakery &amp; Desserts'])}</div></div></div>
<div class=half><p>After</p><div class=card style="margin-top:52px"><div class=pr>Step 1 of 4<b>25%</b></div><div class=bar></div><h3>Let's set up your business</h3><small>Start with the name your customers and team will know you by.</small>{f('Business name', 'e.g. The Golden Fork')}<div class=btn style="margin-top:4px">Continue</div></div></div></div>''')

@thumb('omnichat')
def omnichat():
    av = lambda t, c, s=34: f'<span class=av style="background:{c};width:{s}px;height:{s}px;font-size:{s * .36:.0f}px">{t}</span>'
    item = lambda t, c, n, k, m, ago, tags, on='': f'<div class="it {on}">{av(t, c)}<div><div class=nm><b>{n}</b>{f"<em>{k}</em>" if k else ""}<small>{ago}</small></div><p>{m}</p><div class=tg>{tags}</div></div></div>'
    chip = lambda t, s='': f'<span style="{s}">{t}</span>'
    css = '''.app{zoom:1.46;display:grid;grid-template-columns:282px 1fr;height:474px;font-family:Inter;color:#111827;font-size:13px}
.av{border-radius:50%;display:grid;place-items:center;color:#fff;font-weight:600;flex:none}
.l{border-right:1px solid #e5e7eb}.l h2{font-size:16px;font-weight:600;padding:16px 16px 12px}.se{margin:0 14px 12px;height:33px;border:1px solid #e5e7eb;border-radius:8px;background:#f9fafc;color:#8b92a0;font-size:12px;display:flex;align-items:center;gap:8px;padding:0 10px}.so{display:flex;align-items:center;gap:5px;height:32px;padding:0 16px;font-size:12px;color:#4b5563;background:#f9fafc;border-top:1px solid #eef0f3}.f{display:flex;gap:6px;padding:0 16px 14px;font-weight:500;font-size:12px;color:#4b5563}.f span{padding:6px 11px;border-radius:7px}.f .on{background:#e4e7ff;color:#4530d6}
.it{display:flex;gap:11px;padding:13px 14px;border-top:1px solid #eef0f3}.it.on{background:#eceffe;box-shadow:inset 3px 0 #4f34f5}.it>div{flex:1;min-width:0}.nm{display:flex;align-items:center;gap:6px}.nm b{font-weight:600}.nm em{font-style:normal;background:#6355f6;color:#fff;font-size:10px;width:17px;height:17px;border-radius:50%;display:grid;place-items:center}.nm small{margin-left:auto;color:#8b92a0;font-size:11px}
.it p{color:#4b5563;font-size:12px;margin:4px 0 8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tg{display:flex;gap:6px;font-size:11px;color:#8b92a0}.tg span{padding:3px 7px;border-radius:4px;border:1px solid #e5e7eb;background:#fff;color:#4b5563}
.c{display:flex;flex-direction:column;background:#f9fafc}.h{height:66px;background:#fff;border-bottom:1px solid #e5e7eb;display:flex;align-items:center;gap:11px;padding:0 20px}.h p{font-size:12px;color:#6b7280;margin-top:2px}.h b{font-weight:600;font-size:14px}
.ty{margin-left:auto;border:1px solid #9aebcd;background:#e9fdf5;color:#0b8f66;border-radius:8px;padding:9px 13px;font-size:12px;display:flex;gap:8px;align-items:center}.ty i{width:7px;height:7px;border-radius:50%;background:#10b981}
.ms{flex:1;padding:18px 20px;display:flex;flex-direction:column;gap:14px;overflow:hidden}.m{max-width:310px;padding:11px 14px;border-radius:12px;line-height:1.5;background:#fff;border:1px solid #e5e7eb}.m.me{align-self:flex-end;background:#dfe3ff;border-color:#dfe3ff;color:#4338a8}
.as{height:44px;background:#fffbe8;border-top:1px solid #f5e6a8;border-bottom:1px solid #f5d96b;display:flex;align-items:center;gap:9px;padding:0 20px;color:#a34708;font-size:13px}.as b{font-weight:600}.as u{margin-left:auto;font-weight:600;text-underline-offset:3px}
.w{background:#fff;padding:16px 20px;height:112px}.w div{border:1px solid #e5e7eb;border-radius:9px;height:90px;padding:13px;color:#9ca3af}'''
    return css, window('OmniChat', 'omnichat/inbox', fav('#4f34f5', '<svg width=22 height=22><path d="M4 18 18 4" stroke=#fff stroke-width=3 /></svg>'), f'''<div class=app><div class=l><h2>Inbox</h2><div class=se>{ic('search', 14)}Search conversations...</div><div class=f><span class=on>All &nbsp;6</span><span>Unassigned</span><span>Mine</span></div><div class=so>Sort by: Latest {ic('chevron-down', 13)}</div>
{item('SM', '#5b6472', 'Sarah Martinez', 3, 'I still haven&rsquo;t received my refund.', '2m ago', chip('Email') + chip('urgent', 'background:#fdeaf0;border-color:#f9c9d8;color:#d0245c'), 'on')}
{item('JC', '#1f2937', 'James Chen', 1, 'Can you help me upgrade my subscription?', '15m ago', chip('Chat') + chip('open', 'background:#e3fbf1;border-color:#a7ecd0;color:#0b8f66'))}
{item('ET', '#0e7fae', 'Emily Thompson', '', 'Thanks for the quick response!', '1h ago', chip('Twitter') + chip('pending', 'background:#fff6df;border-color:#f8dd9a;color:#b56a05'))}</div>
<div class=c><div class=h>{av('SM', '#5b6472')}<div><b>Sarah Martinez</b><p>sarah.martinez@email.com</p></div><div class=ty><i></i>Mike Johnson is typing...</div></div>
<div class=ms><div class=m>Hi, I requested a refund for order #12345 three days ago but haven't received it yet.</div><div class="m me">Hi Sarah! I'm checking on your refund request right now. Let me pull up your order details.</div><div class=m>Thank you. Order number is #12345. I was charged $149.99.</div></div>
<div class=as>{av('MJ', '#2c7a4b', 24)}<span>This conversation is assigned to <b>Mike Johnson</b></span><u>Take over</u></div><div class=w><div>Type your message...</div></div></div></div>''')

@thumb('hebe')
def hebe():
    css = '''.app{zoom:1.3;height:535px;font-family:Inter;color:#1b2a1c;background:#fff}
.bk{height:44px;border-bottom:1px solid #eceeea;display:flex;align-items:center;gap:8px;padding:0 44px;font-size:12.5px;color:#7b867a}
.g{display:grid;grid-template-columns:430px 1fr;gap:36px;padding:28px 44px}.ph{position:relative;height:430px;border-radius:14px;background:url(src/tomatoes.jpg) center/cover}
.tag{position:absolute;left:11px;top:11px;background:#e85d3f;color:#fff;font-weight:600;font-size:11.5px;padding:7px 14px;border-radius:14px}.ht{position:absolute;right:9px;top:9px;width:34px;height:34px;border-radius:50%;background:#fff;display:grid;place-items:center;color:#7b867a}
.cat{color:#e85d3f;font-weight:600;font-size:12px}h1{font-size:27px;letter-spacing:-.02em;margin:9px 0 8px}.s{color:#7b867a;font-size:13px}.st{display:inline-flex;gap:6px;align-items:center;background:#ecf7e6;color:#5e9e3c;border-radius:12px;font-size:11.5px;padding:6px 11px;margin-top:15px}
hr{border:0;border-top:1px solid #eceeea;margin:20px 0}.pr{font-weight:800;font-size:29px;color:#e85d3f}.pr small{font-weight:400;font-size:13px;color:#7b867a}.mo{font-size:12.5px;color:#7b867a;margin-top:6px}
.q{font-weight:600;font-size:13px;margin-bottom:10px}.qr{display:flex;align-items:center;gap:14px;font-size:13px;color:#7b867a}.qr b{color:#e85d3f}.stp{display:flex;align-items:center;gap:20px;border:1px solid #e3e6e1;border-radius:20px;height:38px;padding:0 15px;color:#1b2a1c;font-weight:600}
.bt{display:grid;grid-template-columns:1fr 128px;gap:12px;margin-top:20px;font-weight:600;font-size:13.5px}.bt div{height:44px;border-radius:22px;display:flex;align-items:center;justify-content:center;gap:8px;border:1px solid #dfe3dc}.bt .a{background:#e85d3f;border-color:#e85d3f;color:#fff}'''
    return css, window('Hebe', 'hebe/premium-tomatoes', fav('#e85d3f', 'H'), f'''<div class=app><div class=bk>{ic('arrow-left', 14)}Back to Products</div><div class=g><div class=ph><span class=tag>Fresh</span><span class=ht>{ic('heart', 16)}</span></div>
<div><div class=cat>Vegetables</div><h1>Premium Tomatoes</h1><div class=s>Vine-ripened perfection from local farms</div><div class=st>{ic('circle-check', 13)}In Stock</div><hr><div class=pr>$4.50 <small>/ kg</small></div><div class=mo>Minimum order: 10 kg</div><hr><div class=q>Quantity (kg)</div><div class=qr><div class=stp>{ic('minus', 13)}10{ic('plus', 13)}</div>Total: <b>$45.00</b></div>
<div class=bt><div class=a>{ic('shopping-cart', 16)}Add to Cart</div><div>Request Quote</div></div></div></div></div>''')

@thumb('gunaka')
def gunaka():
    r = lambda i, l: f'<div class=r><span>{ic(i, 18, 1.7)}</span>{l}{ic("chevron-right", 16, 1.8, "ch")}</div>'
    css = '''.app{zoom:1.42;height:490px;font-family:Geist;color:#23211e;font-size:14px;background:#fff}
.top{height:54px;border-bottom:1px solid #ebeae6}.w{width:500px;margin:0 auto}.top .w{height:100%;display:flex;align-items:center;justify-content:space-between}.top img{height:20px}.o{display:flex;gap:8px;align-items:center;font-weight:500;font-size:13px}
h1{font-size:20px;font-weight:600;letter-spacing:-.01em;margin:24px 0 16px}.b{border:1px solid #e6e4df;border-radius:13px;padding:17px 16px;margin-bottom:16px}.b b{font-weight:600;font-size:15px}.b p{color:#5f5b54;margin:8px 0 13px}.bt{display:inline-flex;gap:8px;align-items:center;background:#b94f2a;color:#fff;font-weight:500;height:36px;padding:0 13px;border-radius:8px}
.r{display:flex;align-items:center;gap:13px;height:56px;border:1px solid #e6e4df;border-radius:13px;padding:0 15px;margin-bottom:9px;font-weight:500}.r span{width:34px;height:34px;border-radius:9px;background:#f5f4ef;display:grid;place-items:center}.ch{margin-left:auto;color:#5f5b54}'''
    return css, window('Gunaka', 'gunaka', fav('none', '<img src="src/gunaka-icon.png" width=22>'), f'''<div class=app><div class=top><div class=w><img src="src/gunaka-logo.png"><div class=o>{ic('log-out', 15)}Keluar</div></div></div><div class=w><h1>TK Uji Penuh</h1><div class=b><b>Tagihan Desember 2026</b><p>Belum diterbitkan.</p><div class=bt>{ic('file-plus', 16, 1.8)}Terbitkan tagihan Desember 2026</div></div>{r('receipt-text', 'Tagihan')}{r('users', 'Data siswa')}{r('shapes', 'Kegiatan')}{r('layers', 'Kelas')}</div></div>''')

@thumb('backroom')
def backroom():
    logo = '<svg width=20 height=20 viewBox="0 0 32 32" fill=none><path d="M3 12A13.500 13.500 0 0 1 29 12M3 20A13.500 13.500 0 0 0 29 20" stroke=#067a57 stroke-width=5 /><path d="M7 16 16 10 25 16 16 22Z" fill=#067a57 /></svg>'
    return '', window('Backroom', 'backroom/dashboard', fav('transparent', logo), '<img src="src/backroom.png" style="width:1178px;display:block">')

@thumb('dribbble')
def dribbble():
    css = '.app{height:690px;background:#5f57f5;color:#fff;padding:92px 88px;font:600 124px/1.02 Barlow;letter-spacing:-.02em}'
    return css, window('Herru Adi', 'dribbble.com/herruadi', fav('#5f57f5', 'H'), "<div class=app>Your data is complex.<br><i>Your UI</i> doesn't<br>have to be.</div>")

@thumb('twincity')
def twincity():
    row = lambda a, b, c: f'<div class=r><div>{a}<small>{b}</small></div><span>{c}</span></div>'
    css = '''.screen{font-family:Inter;color:#111;padding:17px 22px;font-size:17px}.sb{display:flex;justify-content:space-between;align-items:center;font-weight:600;font-size:16px;padding:0 10px}.sb div{display:flex;gap:7px;align-items:center}
h1{font-weight:500;font-size:25px;text-align:center;margin:12px 0 22px;letter-spacing:-.01em}h2{font-weight:500;font-size:18px;margin:0 0 13px}
.b{border:1px solid #e9ebe9;border-radius:18px;padding:4px 16px}.r{display:flex;justify-content:space-between;padding:14px 4px 13px;border-bottom:1px solid #eceeec}.r:last-child{border:0}.r small{display:block;font-size:13px;color:#7d817e;margin-top:3px}.r span{color:#5e5310;font-size:15.5px}.t{font-weight:700;align-items:center}.t span{font-weight:700;color:#4d4408}
.w{border:1px solid #e9ebe9;background:#fafbfa;border-radius:16px;padding:16px;display:grid;grid-template-columns:36px 1fr;font-weight:500}.w p{grid-column:2;font-weight:400;font-size:15px;color:#7d817e;margin-top:5px;line-height:1.35}'''
    sb = '<svg width=18 height=13 viewBox="0 0 18 13" fill=#111><rect y=8 width=3 height=5 rx=1 /><rect x=5 y=5.500 width=3 height=7.500 rx=1 /><rect x=10 y=3 width=3 height=10 rx=1 /><rect x=15 width=3 height=13 rx=1 /></svg>' + ic('wifi', 19, 2.6) + '<svg width=27 height=13 viewBox="0 0 27 13"><rect x=.5 y=.5 width=22 height=12 rx=3.500 fill=none stroke=#111 opacity=.4 /><rect x=2 y=2 width=19 height=9 rx=2 fill=#111 /><rect x=24 y=4.500 width=1.800 height=4 rx=.9 fill=#111 opacity=.5 /></svg>'
    return css, f'''<div class=phone><div class=screen><div class=sb>9:41<div>{sb}</div></div><div style="margin:20px 6px 0">{ic('arrow-left', 25)}</div><h1>My Points</h1><h2>How You've Earned Points</h2><div class=b>{row('Welcome bonus', '1 Time &rarr; +10 Credits', '+10 Points')}{row('Night hosted', '0 Completed &rarr; 0 Credits', '+1 per night')}{row('Friend referrals', '0 Completed &rarr; 0 Credits', '+3 per friend')}{row('Quick replies', '0 Completed &rarr; 0 Credits', '+2 per month')}{row('Point spent', '0 Night booked', '-1 per night booked')}<div class="r t">Total<span>10 Points</span></div></div>
<h2 style="margin-top:28px">Ways to Earn More Credits</h2><div class=w>{ic('house-plus', 23)}Host a Guest<p>Get 1 credit for every night you host.</p></div></div></div>'''

async def main(names):
    from playwright.async_api import async_playwright
    from PIL import Image
    OUT.mkdir(parents=True, exist_ok=True)
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=os.environ.get('CHROME') or None, channel=None if os.environ.get('CHROME') else 'chrome', args=['--no-sandbox', '--allow-file-access-from-files'])
        for n in names:
            css, body = THUMBS[n]()
            f = HERE / f'.{n}.html'
            f.write_text(f'<!doctype html><meta charset=utf-8><link rel=stylesheet href=frame.css><style>{css}</style><div class=canvas>{body}</div>')
            g = await b.new_page(viewport={'width': 1440, 'height': 900}, device_scale_factor=2)
            await g.goto(f.resolve().as_uri()); await g.evaluate('document.fonts.ready')
            png = HERE / f'.{n}.png'
            await g.screenshot(path=str(png), omit_background=True); await g.close()
            Image.open(png).save(OUT / f'{n}.webp', quality=92, method=6)
            f.unlink(); png.unlink()
        await b.close()
    if not sys.argv[1:] or 'undangan' in sys.argv[1:]:  # already a finished phone picture
        Image.open(HERE / 'src/undangan.png').save(OUT / 'undangan.webp', quality=92, method=6)

asyncio.run(main([a for a in sys.argv[1:] if a in THUMBS] or (list(THUMBS) if not sys.argv[1:] else [])))
