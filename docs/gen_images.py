from PIL import Image, ImageDraw, ImageFont

SERIF_B = r"C:\Windows\Fonts\georgiab.ttf"
SERIF_R = r"C:\Windows\Fonts\georgia.ttf"

# --- Profile placeholder (portrait, 800x1000) ---
W, H = 800, 1000
img = Image.new("RGB", (W, H), "#EAF0F4")
d = ImageDraw.Draw(img)
# subtle framed inner area
d.rectangle([24, 24, W - 24, H - 24], outline="#244A67", width=2)
f1 = ImageFont.truetype(SERIF_B, 150)
f2 = ImageFont.truetype(SERIF_R, 34)
f3 = ImageFont.truetype(SERIF_R, 26)
t = "SD"
bb = d.textbbox((0, 0), t, font=f1)
d.text(((W - (bb[2] - bb[0])) / 2, 330), t, font=f1, fill="#244A67")
t = "Dr. Sangita Dutta"
bb = d.textbbox((0, 0), t, font=f2)
d.text(((W - (bb[2] - bb[0])) / 2, 530), t, font=f2, fill="#19374F")
t = "Associate Professor"
bb = d.textbbox((0, 0), t, font=f3)
d.text(((W - (bb[2] - bb[0])) / 2, 585), t, font=f3, fill="#667481")
t = "UEM Kolkata, India"
bb = d.textbbox((0, 0), t, font=f3)
d.text(((W - (bb[2] - bb[0])) / 2, 622), t, font=f3, fill="#667481")
t = "Portrait photograph pending"
bb = d.textbbox((0, 0), t, font=f3)
d.text(((W - (bb[2] - bb[0])) / 2, H - 90), t, font=f3, fill="#A77B43")
img.save(r"public\images\profile\sangita-dutta.jpg", quality=92)

# --- App icon 512x512 PNG ---
S = 512
ic = Image.new("RGB", (S, S), "#244A67")
di = ImageDraw.Draw(ic)
fi = ImageFont.truetype(SERIF_B, 240)
bb = di.textbbox((0, 0), "SD", font=fi)
di.text(((S - (bb[2] - bb[0])) / 2, (S - (bb[3] - bb[1])) / 2 - bb[1]), "SD", font=fi, fill="#FFFFFF")
di.rectangle([12, 12, S - 12, S - 12], outline="#A77B43", width=6)
ic.save(r"src\app\icon.png")

# --- Open Graph image 1200x630 ---
OW, OH = 1200, 630
og = Image.new("RGB", (OW, OH), "#FFFFFF")
do = ImageDraw.Draw(og)
do.rectangle([0, 0, OW, 6], fill="#244A67")
do.rectangle([0, OH - 6, OW, OH], fill="#A77B43")
fo1 = ImageFont.truetype(SERIF_B, 78)
fo2 = ImageFont.truetype(SERIF_R, 36)
fo3 = ImageFont.truetype(SERIF_R, 30)
t = "Dr. Sangita Dutta"
do.text((100, 200), t, font=fo1, fill="#19374F")
do.text((100, 310), "Associate Professor  ·  UEM Kolkata", font=fo2, fill="#667481")
do.text((100, 370), "Social Network Analysis · AI · Machine Learning", font=fo3, fill="#A77B43")
do.text((100, 430), "Research · Publications · Teaching", font=fo3, fill="#667481")
og.save(r"public\images\og-image.png")

print("done")
