import*as f from'fs';let m='Restart required to install updates. Your 40 unsaved tabs will now close, and yes — the one you actually needed was among them.'
f.writeFileSync('/output/entry.txt',m)
