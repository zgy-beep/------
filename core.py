# -*- coding: utf-8 -*-
"""
简单字帖生成工具
功能：
1. 输入文字内容
2. 生成田字格字帖图片
3. 支持自定义字体、字号、行列

依赖：Pillow
pip install pillow
"""

from PIL import Image, ImageDraw, ImageFont
import os

class CopybookGenerator:
    def __init__(self,
                 text,
                 font_path="C:/Windows/Fonts/simhei.ttf",
                 font_size=80,
                 grid_size=120,
                 cols=8,
                 rows=10,
                 output="copybook.png"):
        self.text = text
        self.font_path = font_path
        self.font_size = font_size
        self.grid_size = grid_size
        self.cols = cols
        self.rows = rows
        self.output = output

        if not os.path.exists(self.font_path):
            raise Exception("字体文件不存在，请检查路径")

        self.font = ImageFont.truetype(self.font_path, self.font_size)

    def draw_grid(self, draw, width, height):
        """绘制田字格"""
        for row in range(self.rows):
            for col in range(self.cols):
                x = col * self.grid_size
                y = row * self.grid_size

                # 外框
                draw.rectangle([
                    (x, y),
                    (x + self.grid_size, y + self.grid_size)
                ], outline="black", width=2)

                # 十字线
                draw.line([
                    (x + self.grid_size // 2, y),
                    (x + self.grid_size // 2, y + self.grid_size)
                ], fill="gray", width=1)

                draw.line([
                    (x, y + self.grid_size // 2),
                    (x + self.grid_size, y + self.grid_size // 2)
                ], fill="gray", width=1)

    def draw_text(self, draw):
        """绘制文字"""
        index = 0
        for row in range(self.rows):
            for col in range(self.cols):
                if index >= len(self.text):
                    return

                char = self.text[index]
                index += 1

                x = col * self.grid_size
                y = row * self.grid_size

                # 获取文字大小
                bbox = self.font.getbbox(char)
                w = bbox[2] - bbox[0]
                h = bbox[3] - bbox[1]

                # 居中
                tx = x + (self.grid_size - w) / 2
                ty = y + (self.grid_size - h) / 2

                draw.text((tx, ty), char, font=self.font, fill="black")

    def generate(self):
        width = self.cols * self.grid_size
        height = self.rows * self.grid_size

        image = Image.new("RGB", (width, height), "white")
        draw = ImageDraw.Draw(image)

        self.draw_grid(draw, width, height)
        self.draw_text(draw)

        image.save(self.output)
        print(f"字帖已生成: {self.output}")


if __name__ == "__main__":
    text = "你好世界欢迎使用字帖生成工具坚持练字每天进步"

    generator = CopybookGenerator(
        text=text,
        font_path="C:/Windows/Fonts/simhei.ttf",  # 可替换为楷体等
        font_size=80,
        grid_size=120,
        cols=8,
        rows=10,
        output="copybook.png"
    )

    generator.generate()
