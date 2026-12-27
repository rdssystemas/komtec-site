# Gera public/dados/reforma-ncm.json (consulta pública de NCM na Reforma Tributária) a partir da tabela
# oficial que o ERP já carrega: ../erp_komtec/src/main/resources/fiscal/reforma-tabela-oficial.json
# (que vem do banco da calculadora oficial da Receita — ver erp_komtec/scripts/gerar-tabela-reforma.py).
#   python -I scripts/gerar-reforma-ncm.py
import json, os, re
aqui = os.path.dirname(os.path.abspath(__file__))
orig = os.path.join(aqui, '..', '..', 'erp_komtec', 'src', 'main', 'resources', 'fiscal', 'reforma-tabela-oficial.json')
d = json.load(open(orig, encoding='utf-8'))
usados = {a['codigo'] for a in d['ncmAplicavel']} | {'000001'}
c = {x['codigo']: [x['cst'], x['cstDescricao'], x['descricao'], x['reducaoIbs'], x['reducaoCbs']]
     for x in d['classificacoes'] if x['codigo'] in usados}
a = [[x['ncm'], x['codigo'], x['anexo'], x['item'], x['texto'], x['excecoes']] for x in d['ncmAplicavel'] if x['codigo'] in c]
limpa = lambda s: re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', '', s or '')).strip()
saida = {'v': d['versaoBanco'], 'c': c, 'a': [[x[0], x[1], x[2], x[3], limpa(x[4]), x[5]] for x in a], 'n': {k: limpa(v) for k, v in d['ncmDescricao'].items()}}
dest = os.path.join(aqui, '..', 'public', 'dados', 'reforma-ncm.json')
json.dump(saida, open(dest, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print(f"versão {saida['v']}: {len(c)} classificações, {len(a)} ligações, {len(saida['n'])} NCM; {os.path.getsize(dest)//1024} KB")
