"""Optional: python bundle.py creates a portable HTML file. No packages required."""
from pathlib import Path
import html,re
root=Path(__file__).parent
def inline(folder):
    def read(name):return (folder/name).read_text(encoding='utf-8')
    s=read('index.html')
    s=re.sub(r'<link rel="?stylesheet"? href="?([\w./]+)"?>',lambda m:'<style>'+read(m[1])+'</style>',s)
    return re.sub(r'<script src="?([\w./]+)"?></script>',lambda m:'<script>\n'+read(m[1])+'\n</script>',s)
g=inline(root/'gate')
s=inline(root)
s=s.replace('src="gate/index.html"', 'srcdoc="'+html.escape(g,quote=True).replace(chr(10),'&#10;').replace('\\','&#92;')+'"')
assert '<script src=' not in s and 'srcdoc=' in s
(root/'StudyTrio.html').write_text(s,encoding='utf-8')
