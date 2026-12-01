# Ilustrações originais (formas simples). Usam só tokens de cor: re-tematizam sozinhas.
INK = 'var(--color-text-default)'
P = 'var(--color-action-primary-default)'
P2 = 'var(--color-action-primary-hover)'
WH = 'var(--color-surface-default)'
MU = 'var(--color-surface-muted)'
SUN = 'var(--color-tag-sun)'
MINT = 'var(--color-tag-mint)'
PEACH = 'var(--color-tag-peach)'
SKY = 'var(--color-tag-sky)'
GROUND = f'<ellipse cx="120" cy="164" rx="78" ry="7" fill="{INK}" opacity=".12"/>'

def _svg(inner, vb='0 0 240 180', cls='illo'):
    return f'<svg class="{cls}" viewBox="{vb}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">{inner}</svg>'

def sofa():
    return _svg(GROUND + f'<rect x="46" y="58" width="148" height="56" rx="16" fill="{P}"/><rect x="24" y="84" width="38" height="62" rx="14" fill="{P2}"/><rect x="178" y="84" width="38" height="62" rx="14" fill="{P2}"/><rect x="40" y="96" width="160" height="48" rx="14" fill="{P}"/><rect x="62" y="104" width="52" height="30" rx="10" fill="{WH}" opacity=".2"/><rect x="126" y="104" width="52" height="30" rx="10" fill="{WH}" opacity=".2"/><rect x="40" y="146" width="10" height="14" rx="3" fill="{INK}"/><rect x="190" y="146" width="10" height="14" rx="3" fill="{INK}"/><circle cx="82" cy="78" r="12" fill="{SUN}"/>')
def tv():
    return _svg(GROUND + f'<rect x="26" y="26" width="188" height="108" rx="10" fill="{INK}"/><rect x="33" y="33" width="174" height="94" rx="5" fill="{P}"/><circle cx="160" cy="66" r="14" fill="{SUN}"/><path d="M33 127 L90 78 L128 108 L158 90 L207 127 Z" fill="{MINT}"/><path d="M33 127 L70 100 L104 127 Z" fill="{WH}" opacity=".35"/><rect x="104" y="134" width="32" height="12" fill="{INK}"/><rect x="78" y="146" width="84" height="7" rx="3.5" fill="{INK}"/>')
def fridge():
    return _svg(GROUND + f'<rect x="72" y="12" width="96" height="150" rx="12" fill="{MU}" stroke="{INK}" stroke-width="3"/><line x1="72" y1="64" x2="168" y2="64" stroke="{INK}" stroke-width="3"/><rect x="82" y="30" width="6" height="22" rx="3" fill="{P}"/><rect x="82" y="80" width="6" height="40" rx="3" fill="{P}"/><circle cx="138" cy="38" r="5" fill="{SKY}"/><rect x="100" y="108" width="52" height="8" rx="4" fill="{INK}" opacity=".12"/>')
def headphones():
    return _svg(GROUND + f'<path d="M62 112 A58 58 0 0 1 178 112" fill="none" stroke="{P}" stroke-width="13" stroke-linecap="round"/><rect x="46" y="98" width="30" height="54" rx="14" fill="{INK}"/><rect x="164" y="98" width="30" height="54" rx="14" fill="{INK}"/><rect x="52" y="108" width="12" height="34" rx="6" fill="{SUN}"/><rect x="176" y="108" width="12" height="34" rx="6" fill="{SUN}"/>')
def airfryer():
    return _svg(GROUND + f'<rect x="64" y="34" width="112" height="120" rx="34" fill="{INK}"/><rect x="64" y="34" width="112" height="40" rx="20" fill="{P}"/><rect x="92" y="100" width="56" height="16" rx="8" fill="{SUN}"/><circle cx="120" cy="54" r="7" fill="{WH}" opacity=".85"/><rect x="104" y="130" width="32" height="6" rx="3" fill="{WH}" opacity=".3"/>')
def phone():
    return _svg(GROUND + f'<rect x="82" y="10" width="76" height="152" rx="16" fill="{INK}"/><rect x="89" y="22" width="62" height="128" rx="9" fill="{P}"/><rect x="97" y="32" width="20" height="20" rx="6" fill="{SUN}"/><rect x="123" y="32" width="20" height="20" rx="6" fill="{MINT}"/><rect x="97" y="58" width="20" height="20" rx="6" fill="{PEACH}"/><rect x="123" y="58" width="20" height="20" rx="6" fill="{SKY}"/><rect x="97" y="96" width="46" height="8" rx="4" fill="{WH}" opacity=".6"/><rect x="97" y="112" width="30" height="8" rx="4" fill="{WH}" opacity=".35"/>')
def room():
    # cena de sala para o banner (fundo transparente)
    inner = (f'<ellipse cx="300" cy="334" rx="250" ry="14" fill="{INK}" opacity=".18"/>'
      f'<rect x="60" y="24" width="120" height="92" rx="8" fill="{WH}" opacity=".95"/><rect x="70" y="34" width="100" height="72" rx="4" fill="{SKY}"/><circle cx="140" cy="58" r="12" fill="{SUN}"/><path d="M70 106 L104 72 L128 92 L148 78 L170 106 Z" fill="{MINT}"/>'
      f'<rect x="228" y="46" width="14" height="250" rx="7" fill="{WH}"/><path d="M196 96 L274 96 L254 46 L216 46 Z" fill="{SUN}"/><rect x="200" y="292" width="86" height="12" rx="6" fill="{WH}"/>'
      f'<rect x="104" y="196" width="320" height="82" rx="26" fill="{SUN}"/><rect x="60" y="226" width="64" height="94" rx="24" fill="{PEACH}"/><rect x="404" y="226" width="64" height="94" rx="24" fill="{PEACH}"/><rect x="84" y="244" width="384" height="78" rx="26" fill="{SUN}"/>'
      f'<rect x="122" y="256" width="132" height="50" rx="16" fill="{WH}" opacity=".35"/><rect x="274" y="256" width="132" height="50" rx="16" fill="{WH}" opacity=".35"/>'
      f'<rect x="96" y="318" width="14" height="22" rx="4" fill="{INK}"/><rect x="430" y="318" width="14" height="22" rx="4" fill="{INK}"/>'
      f'<rect x="470" y="236" width="34" height="62" rx="8" fill="{WH}"/><path d="M487 236 C 450 200 470 168 487 150 C 504 168 524 200 487 236 Z" fill="{MINT}"/><path d="M487 236 C 520 210 540 190 520 164 C 500 180 490 206 487 236 Z" fill="{MINT}" opacity=".7"/>')
    return _svg(inner, '0 0 560 350', 'illo illo--hero')
ALL = {'sofa': sofa, 'tv': tv, 'fridge': fridge, 'headphones': headphones, 'airfryer': airfryer, 'phone': phone, 'room': room}

LILAC = 'var(--color-tag-lilac)'
AQUA = 'var(--color-tag-aqua)'

# ---- v0.4.2: ilustrações dos outros modelos (mesma regra: só tokens, fundo transparente) ----
def house():
    return _svg(GROUND + f'<path d="M50 92 L120 38 L190 92 Z" fill="{P}"/><rect x="62" y="88" width="116" height="72" rx="6" fill="{WH}" stroke="{INK}" stroke-width="3"/><rect x="104" y="114" width="32" height="46" rx="4" fill="{SUN}"/><rect x="74" y="102" width="22" height="22" rx="3" fill="{SKY}"/><rect x="144" y="102" width="22" height="22" rx="3" fill="{SKY}"/><rect x="150" y="46" width="14" height="28" fill="{INK}"/>')
def car():
    return _svg(GROUND + f'<path d="M40 120 L58 84 Q64 72 78 72 L156 72 Q170 72 178 84 L200 120 Z" fill="{P}"/><rect x="30" y="112" width="180" height="34" rx="14" fill="{P}"/><path d="M76 82 L92 82 L92 112 L62 112 Z M102 82 L150 82 L168 112 L102 112 Z" fill="{SKY}"/><circle cx="74" cy="148" r="16" fill="{INK}"/><circle cx="166" cy="148" r="16" fill="{INK}"/><circle cx="74" cy="148" r="6" fill="{MU}"/><circle cx="166" cy="148" r="6" fill="{MU}"/><rect x="190" y="120" width="16" height="8" rx="4" fill="{SUN}"/>')
def heart():
    return _svg(GROUND + f'<path d="M120 152 C 60 112 40 86 52 62 C 64 38 98 38 120 66 C 142 38 176 38 188 62 C 200 86 180 112 120 152 Z" fill="{WH}"/><path d="M70 96 L96 96 L106 76 L120 116 L132 92 L170 92" fill="none" stroke="{P}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>')
def plane():
    return _svg(GROUND + f'<circle cx="182" cy="44" r="18" fill="{SUN}"/><path d="M30 112 L196 70 Q214 66 212 80 Q210 90 196 94 L60 130 Z" fill="{P}"/><path d="M104 96 L140 40 L160 36 L142 88 Z" fill="{P2}"/><path d="M60 122 L52 98 L66 96 L80 116 Z" fill="{P2}"/><path d="M118 104 L132 146 L150 142 L146 98 Z" fill="{P2}"/><rect x="40" y="148" width="60" height="6" rx="3" fill="{MINT}"/><rect x="120" y="156" width="80" height="6" rx="3" fill="{MINT}" opacity=".7"/>')
def umbrella_home():
    inner = (f'<ellipse cx="280" cy="330" rx="230" ry="12" fill="{INK}" opacity=".18"/>'
      f'<path d="M110 150 A170 120 0 0 1 450 150 Z" fill="{SUN}"/><path d="M110 150 Q153 128 195 150 Q238 128 280 150 Q323 128 365 150 Q408 128 450 150" fill="{PEACH}"/>'
      f'<rect x="276" y="40" width="8" height="34" rx="4" fill="{WH}"/>'
      f'<path d="M180 222 L280 160 L380 222 Z" fill="{WH}"/><rect x="196" y="218" width="168" height="108" rx="8" fill="{WH}"/><rect x="262" y="262" width="36" height="64" rx="4" fill="{SKY}"/>'
      f'<rect x="212" y="238" width="34" height="30" rx="4" fill="{MINT}"/><rect x="314" y="238" width="34" height="30" rx="4" fill="{MINT}"/>'
      f'<circle cx="90" cy="300" r="26" fill="{MINT}"/><rect x="86" y="300" width="8" height="30" fill="{WH}"/><circle cx="470" cy="296" r="30" fill="{MINT}" opacity=".85"/><rect x="466" y="296" width="8" height="34" fill="{WH}"/>')
    return _svg(inner, '0 0 560 350', 'illo illo--hero')
def phone_lock():
    inner = (f'<ellipse cx="200" cy="330" rx="150" ry="12" fill="{INK}" opacity=".18"/>'
      f'<rect x="130" y="30" width="140" height="290" rx="26" fill="{INK}"/><rect x="142" y="50" width="116" height="250" rx="14" fill="{WH}"/>'
      f'<rect x="176" y="120" width="48" height="40" rx="8" fill="{LILAC}"/><path d="M186 120 V106 A14 14 0 0 1 214 106 V120" fill="none" stroke="{P}" stroke-width="7"/><circle cx="200" cy="140" r="5" fill="{P}"/>'
      f'<rect x="162" y="186" width="76" height="10" rx="5" fill="{MU}"/><rect x="162" y="206" width="76" height="10" rx="5" fill="{MU}"/><rect x="162" y="236" width="76" height="22" rx="11" fill="{P}"/>'
      f'<circle cx="84" cy="96" r="22" fill="{SUN}"/><path d="M74 96 L82 104 L96 88" fill="none" stroke="{INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'
      f'<rect x="296" y="210" width="70" height="44" rx="12" fill="{MINT}"/><circle cx="316" cy="232" r="6" fill="{INK}"/><rect x="328" y="228" width="26" height="8" rx="4" fill="{INK}"/>')
    return _svg(inner, '0 0 400 350', 'illo illo--hero')
def growth():
    return _svg(GROUND + f'<rect x="40" y="110" width="30" height="46" rx="6" fill="{SKY}"/><rect x="84" y="88" width="30" height="68" rx="6" fill="{MINT}"/><rect x="128" y="64" width="30" height="92" rx="6" fill="{SUN}"/><rect x="172" y="40" width="30" height="116" rx="6" fill="{P}"/><path d="M44 92 L96 66 L140 46 L196 22" fill="none" stroke="{INK}" stroke-width="5" stroke-linecap="round"/><circle cx="196" cy="22" r="7" fill="{INK}"/>')
def clinic():
    inner = (f'<ellipse cx="280" cy="330" rx="230" ry="12" fill="{INK}" opacity=".18"/>'
      f'<rect x="150" y="70" width="260" height="256" rx="14" fill="{WH}"/><rect x="150" y="70" width="260" height="56" rx="14" fill="{AQUA}"/>'
      f'<rect x="260" y="84" width="40" height="28" rx="4" fill="{WH}"/><rect x="274" y="88" width="12" height="20" fill="{P}"/><rect x="270" y="92" width="20" height="12" fill="{P}"/>'
      f'<rect x="176" y="150" width="56" height="48" rx="6" fill="{SKY}"/><rect x="252" y="150" width="56" height="48" rx="6" fill="{SKY}"/><rect x="328" y="150" width="56" height="48" rx="6" fill="{SKY}"/>'
      f'<rect x="252" y="236" width="56" height="90" rx="6" fill="{P}"/><rect x="176" y="222" width="56" height="48" rx="6" fill="{SKY}"/><rect x="328" y="222" width="56" height="48" rx="6" fill="{SKY}"/>'
      f'<circle cx="90" cy="290" r="34" fill="{MINT}"/><rect x="86" y="290" width="8" height="40" fill="{WH}"/><circle cx="470" cy="286" r="38" fill="{MINT}" opacity=".85"/><rect x="466" y="286" width="8" height="44" fill="{WH}"/>')
    return _svg(inner, '0 0 560 350', 'illo illo--hero')
def clipboard():
    return _svg(GROUND + f'<rect x="66" y="22" width="108" height="138" rx="10" fill="{WH}" stroke="{INK}" stroke-width="3"/><rect x="96" y="14" width="48" height="20" rx="6" fill="{P}"/><path d="M84 62 L92 70 L104 56" fill="none" stroke="{P}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><rect x="114" y="60" width="44" height="8" rx="4" fill="{MU}"/><path d="M84 96 L92 104 L104 90" fill="none" stroke="{P}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><rect x="114" y="94" width="44" height="8" rx="4" fill="{MU}"/><rect x="84" y="128" width="74" height="8" rx="4" fill="{MU}"/>')
def sleep():
    return _svg(GROUND + f'<path d="M150 30 A62 62 0 1 0 196 128 A50 50 0 0 1 150 30 Z" fill="{SUN}"/><circle cx="64" cy="48" r="4" fill="{INK}"/><circle cx="196" cy="40" r="3" fill="{INK}"/><circle cx="48" cy="120" r="3" fill="{INK}"/><path d="M180 70 h18 l-18 20 h18" fill="none" stroke="{P}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>')
def water():
    return _svg(GROUND + f'<path d="M92 34 L148 34 L140 156 Q139 162 132 162 L108 162 Q101 162 100 156 Z" fill="{WH}" stroke="{INK}" stroke-width="3"/><path d="M98 84 L142 84 L138 154 Q137 158 132 158 L108 158 Q103 158 102 154 Z" fill="{SKY}"/><path d="M176 70 C 168 84 164 92 176 98 C 188 92 184 84 176 70 Z" fill="{SKY}"/><path d="M60 96 C 54 106 52 112 60 116 C 68 112 66 106 60 96 Z" fill="{SKY}"/>')
def screen_off():
    inner = (f'<ellipse cx="280" cy="330" rx="230" ry="12" fill="{INK}" opacity=".25"/>'
      f'<rect x="110" y="50" width="340" height="210" rx="14" fill="{INK}"/><rect x="124" y="64" width="312" height="182" rx="6" fill="{P2}"/>'
      f'<rect x="124" y="96" width="312" height="10" fill="{WH}" opacity=".12"/><rect x="124" y="150" width="312" height="18" fill="{WH}" opacity=".1"/><rect x="124" y="206" width="312" height="8" fill="{WH}" opacity=".14"/>'
      f'<circle cx="250" cy="146" r="10" fill="{WH}"/><circle cx="310" cy="146" r="10" fill="{WH}"/><path d="M252 196 Q280 178 308 196" fill="none" stroke="{WH}" stroke-width="7" stroke-linecap="round"/>'
      f'<rect x="262" y="260" width="36" height="30" fill="{INK}"/><rect x="214" y="290" width="132" height="12" rx="6" fill="{INK}"/>'
      f'<path d="M470 240 L520 240 L510 330 L480 330 Z" fill="{SUN}"/><circle cx="480" cy="232" r="14" fill="{WH}"/><circle cx="500" cy="226" r="14" fill="{WH}"/><circle cx="514" cy="238" r="12" fill="{WH}"/>')
    return _svg(inner, '0 0 560 350', 'illo illo--hero')
def poster(a, b, shape):
    shapes = {'mountain': f'<circle cx="160" cy="54" r="18" fill="{b}"/><path d="M0 180 L80 80 L130 130 L170 96 L240 180 Z" fill="{WH}" opacity=".85"/>',
              'planet': f'<circle cx="120" cy="90" r="46" fill="{b}"/><ellipse cx="120" cy="90" rx="86" ry="16" fill="none" stroke="{WH}" stroke-width="6"/>',
              'wave': f'<path d="M0 120 Q60 80 120 120 T240 120 V180 H0 Z" fill="{b}"/><path d="M0 146 Q60 106 120 146 T240 146 V180 H0 Z" fill="{WH}" opacity=".6"/>'}
    return _svg(f'<rect width="240" height="180" fill="{a}"/>' + shapes[shape], cls='illo illo--fill')
ALL.update({'house': house, 'car': car, 'heart': heart, 'plane': plane, 'umbrella_home': umbrella_home, 'phone_lock': phone_lock, 'growth': growth,
            'clinic': clinic, 'clipboard': clipboard, 'sleep': sleep, 'water': water, 'screen_off': screen_off,
            'poster_mountain': lambda: poster(P, SUN, 'mountain'), 'poster_planet': lambda: poster(INK, PEACH, 'planet'), 'poster_wave': lambda: poster(P2, SKY, 'wave')})

def illo(n): return ALL[n]()
