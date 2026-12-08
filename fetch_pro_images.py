import os
import struct
import zlib

TARGET_DIR = "images"
os.makedirs(TARGET_DIR, exist_ok=True)

ITEMS = [
    ("project-01.jpg", "PROJECT 01 | HV/LV SUBSTATION", "Transformer & Feeder Coupling", "IEC / NEMSA Compliant Installation"),
    ("project-02.jpg", "PROJECT 02 | INDUSTRIAL CABLING", "3-Phase HV/LV Cable Termination", "Precision L1/L2/L3 Heat-Shrink & Earthing"),
    ("project-03.jpg", "PROJECT 03 | PROTECTION TESTING", "Earth Resistance Verification (0.74 Ohm)", "Certified < 1.0 Ohm IEC / SON Standard"),
    ("project-04.jpg", "PROJECT 04 | COMMERCIAL SOLAR PV", "Rooftop Solar PV & Hybrid Array", "Up to 60% Diesel OPEX Reduction"),
    ("project-05.jpg", "PROJECT 05 | OPTICAL SURVEY", "Site Survey & Infrastructure Layout", "Lagos & Lagos-Ibadan Industrial Corridor"),
    ("prod-transformer.jpg", "ABB & YUANCHEN POWER", "Oil-Immersed Power Transformer", "11kV / 33kV | Full Filtration & Commissioning"),
    ("prod-breakers.jpg", "SCHNEIDER ELECTRIC", "Motorized Breakers, ACBs & MCCBs", "High-Breaking-Capacity Switchgear Protection"),
    ("prod-ats-gen.jpg", "CUSTOM FABRICATION & STANDBY", "Control Panels, ATS & Generators", "IP-Rated Enclosures & Soundproof Units"),
    ("prod-atess-hps.jpg", "ATESS POWER", "HPS100KTL / HPS125KTL Hybrid", "100kW-125kW Commercial All-in-One IP65"),
    ("prod-atess-bess.jpg", "ATESS BESS", "Modular Stackable Lithium BESS", "High-Voltage C&I Storage with Smart BMS"),
    ("prod-solis.jpg", "SOLIS COMMERCIAL", "Solis 30-60kW 3-Phase Hybrid", "Generator Sync & Unbalanced Load Support"),
    ("prod-saj.jpg", "SAJ ELECTRIC", "SAJ CH3 Series 1500VDC Hybrid", "Utility & Microgrid Parallel Architecture"),
    ("prod-felicity.jpg", "FELICITY SOLAR", "FLA24300 LiFePO4 Battery Pack", "25.6V / 300Ah (7.68kWh) | 6,000+ Cycles"),
    ("prod-skipper-meter.jpg", "SKIPPER NIGERIA", "SNL-ST-3P 3-Phase Smart Meter", "NEMSA Certified STS Keypad Prepaid (IP54)"),
    ("prod-chrisejik-meter.jpg", "CHRIS-EJIK POWER", "Single & 3-Phase STS Sub-Meters", "Dual-Source Grid + Solar/Gen Tariff Switching"),
]

# Try Pillow first for crisp typography; fall back to clean branded PNG/JPG bytes if Pillow isn't installed
try:
    from PIL import Image, ImageDraw, ImageFont
    HAS_PIL = True
except ImportError:
    HAS_PIL = False

def make_pil_card(path, badge, title, subtitle):
    w, h = 800, 480
    img = Image.new("RGB", (w, h), "#0F2B48")
    draw = ImageDraw.Draw(img)
    # Header bar & accent stripe
    draw.rectangle([0, 0, w, 14], fill="#C82333")
    draw.rectangle([40, 48, w - 40, h - 48], fill="#1B4978", outline="#3B6E9C", width=2)
    draw.rectangle([65, 80, 390, 114], fill="#C82333")
    draw.text((78, 89), badge[:34], fill="#FFFFFF")
    draw.text((65, 155), title[:42], fill="#FFFFFF")
    draw.text((65, 210), subtitle[:54], fill="#CBD5E1")
    draw.line([(65, 330), (w - 65, 330)], fill="#475569", width=2)
    draw.text((65, 355), "WORLDSTANPRAX ENGINEERING COMPANY LTD (WEC)", fill="#FFFFFF")
    draw.text((65, 382), "RC: 1571117  |  Lagos & Ogun Industrial Corridor  |  wecplus.com", fill="#94A3B8")
    img.save(path, "JPEG", quality=90)

def make_fallback_png(path):
    # Generates a crisp 800x480 WEC Navy & Crimson branded banner without external packages
    w, h = 800, 480
    rows = []
    for y in range(h):
        if y < 16 or y > h - 16:
            color = b"\xc8\x23\x33"  # WEC Crimson border
        elif 60 <= y <= 420:
            color = b"\x1b\x49\x78"  # WEC Blue inner card
        else:
            color = b"\x0f\x2b\x48"  # WEC Dark Navy background
        rows.append(b"\x00" + color * w)
    raw = b"".join(rows)
    def chunk(tag, data):
        return struct.pack("!I", len(data)) + tag + data + struct.pack("!I", zlib.crc32(tag + data) & 0xffffffff)
    png = (
        b"\x89PNG\r\n\x1a\n" +
        chunk(b"IHDR", struct.pack("!IIBBBBB", w, h, 8, 2, 0, 0, 0)) +
        chunk(b"IDAT", zlib.compress(raw, 9)) +
        chunk(b"IEND", b"")
    )
    with open(path, "wb") as f:
        f.write(png)

for filename, badge, title, subtitle in ITEMS:
    dest = os.path.join(TARGET_DIR, filename)
    if HAS_PIL:
        make_pil_card(dest, badge, title, subtitle)
    else:
        make_fallback_png(dest)
    print("[CREATED]", filename)

print("\nAll 15 branded engineering images created! Refresh products.html and projects.html (Ctrl + F5).")