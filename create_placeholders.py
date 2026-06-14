from PIL import Image, ImageDraw, ImageFont
import os

def create_placeholder(path, width, height, text, bg_color, text_color=(255,255,255)):
    img = Image.new('RGB', (width, height), bg_color)
    draw = ImageDraw.Draw(img)
    # Draw a simple icon
    draw.rectangle([width//4, height//4, 3*width//4, 3*height//4], outline=text_color, width=3)
    draw.line([width//4, height//4, 3*width//4, 3*height//4], fill=text_color, width=2)
    draw.line([3*width//4, height//4, width//4, 3*height//4], fill=text_color, width=2)
    # Add text
    draw.text((width//2, height//2), text, fill=text_color, anchor="mm")
    img.save(path, 'JPEG', quality=85)

os.makedirs('images/hero', exist_ok=True)
os.makedirs('images/childhood', exist_ok=True)
os.makedirs('images/growing-up', exist_ok=True)
os.makedirs('images/present', exist_ok=True)
os.makedirs('images/memory-jar', exist_ok=True)

# Hero
create_placeholder('images/hero/hero.jpg', 1920, 1080, 'Hero Photo', (180, 100, 130))

# Childhood photos
colors = [(220,150,170), (200,130,160), (190,120,150), (210,140,165), (195,125,155)]
for i in range(1, 6):
    create_placeholder(f'images/childhood/child{i}.jpg', 600, 500, f'Age {i} Photo', colors[i-1])

# Growing up photos
gu_colors = [(150,130,200), (140,120,190), (160,140,210), (130,110,180)]
for i in range(1, 5):
    create_placeholder(f'images/growing-up/grow{i}.jpg', 600, 500, f'Growing Up {i}', gu_colors[i-1])

# Present day photos (for masonry grid)
p_colors = [(100,180,160), (90,170,150), (110,190,170), (95,175,155), (105,185,165), (115,195,175)]
for i in range(1, 7):
    h = 400 if i % 2 == 0 else 550
    create_placeholder(f'images/present/present{i}.jpg', 500, h, f'Present {i}', p_colors[i-1])

print("All placeholder images created!")
