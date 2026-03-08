import os
import re

# 要修复的文件列表
files_to_fix = [
    'game/etherlane-server/app/data/wuxia_data.py',
    'game/etherlane-server/app/data/combat_animations.py',
    'game/etherlane-server/app/data/models_3d.py'
]

def fix_true_in_file(file_path):
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
        
        # 替换独立的 true 为 True，但要避免替换字符串中的 true
        # 使用正则匹配单词边界的 true
        fixed_content = re.sub(r'\btrue\b', 'True', content)
        
        if fixed_content != content:
            with open(file_path, 'w', encoding='utf-8') as f:
                f.write(fixed_content)
            print(f'Fixed: {file_path}')
        else:
            print(f'No changes needed: {file_path}')
            
    except Exception as e:
        print(f'Error processing {file_path}: {e}')

if __name__ == '__main__':
    os.chdir('/Users/zebinshen/17621190332')
    for file_path in files_to_fix:
        if os.path.exists(file_path):
            fix_true_in_file(file_path)
        else:
            print(f'File not found: {file_path}')
