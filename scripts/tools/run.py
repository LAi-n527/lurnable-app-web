import sys, importlib.util
sys.path.insert(0, '/home/claude/build'); sys.path.insert(0, '/home/claude/build/tools')
import toolkit
for name in sys.argv[1:]:
    sp = importlib.util.spec_from_file_location(name, f'/home/claude/build/tools/{name}.py'); m = importlib.util.module_from_spec(sp); sp.loader.exec_module(m)
    print('built', toolkit.build(m.spec))
