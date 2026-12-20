"""Validate the project references without launching the Unity Editor."""
from pathlib import Path
import json
import re
import struct
root = Path(__file__).resolve().parents[1]
assets = root / 'Assets'
settings = root / 'ProjectSettings'
ids = {}
for path in assets.rglob('*'):
    if path.suffix == '.meta':
        assert path.with_suffix('').exists(), path
        continue
    meta = Path(str(path)+'.meta').read_text()
    guid = re.search(r'^guid: ([0-9a-f]{32})$',meta,re.M)[1]
    assert guid not in ids, path
    ids[guid]=path
build = (settings/'EditorBuildSettings.asset').read_text()
scene = ids[re.search('guid: ([0-9a-f]{32})',build)[1]]
assert 'enabled: 1' in build and scene.relative_to(root).as_posix() in build
entry = ids[re.search(r'm_Script: .*guid: ([0-9a-f]{32})',scene.read_text())[1]]
assert entry.name == 'Megaknedlik.cs' and 'public sealed class Megaknedlik : MonoBehaviour' in entry.read_text()
code = '\n'.join(p.read_text() for p in (assets/'Scripts').glob('*.cs'))
for kind, name in re.findall(r'Resources.Load<(\w+)>\("([^"]+)"\)',code):
    ext={'Texture2D':'.png','Shader':'.shader','AudioClip':'.mp3'}[kind]
    assert (assets/'Resources'/(name+ext)).stat().st_size>500
assert struct.unpack('>II',(assets/'Resources/Portrait.png').read_bytes()[16:24])==(384,384)
assert 'activeInputHandler: 0' in (settings/'ProjectSettings.asset').read_text()
assert 'com.unity.modules.audio' in json.loads((root/'Packages/manifest.json').read_text())['dependencies']
times=[float(t.strip('f')) for t in re.search(r'float\[\] lines=\{([^}]+)\}',code)[1].split(',')]
assert len(times)==10 and times[0]==0 and all(a<b for a,b in zip(times,times[1:]))
print('Checked scene, script, GUIDs, resources, settings and nine voice cues.')
