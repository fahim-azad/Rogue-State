market_access=True
from pathlib import Path
marina_access=freight_access=point_access=True
exec(Path(__file__).with_name('lantern.py').read_text(encoding='utf8'))
