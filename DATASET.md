# 📥 Guia de Download - Dataset Reuters C50

## Opção 1: Download Direto

### Via UCI Machine Learning Repository
1. Acesse: [Reuters-21578 Dataset](http://kdd.ics.uci.edu/databases/reuters21578/)
2. Baixe a versão **C50train** (ou ambas C50train e C50test)
3. Extraia os arquivos

### Tamanho Esperado
- **C50train**: ~25-30 MB descompactado
- **2500 documentos** em ~50 subpastas (uma por autor)

---

## Opção 2: Preparar Seus Próprios Dados

Se quiser usar textos diferentes, organize assim:

```
MeuDataset/
├── Autor1/
│   ├── artigo1.txt
│   ├── artigo2.txt
│   └── ...
├── Autor2/
│   ├── artigo1.txt
│   ├── artigo2.txt
│   └── ...
└── Autor3/
    ├── artigo1.txt
    └── ...
```

**Requisitos:**
- Pasta raiz contém subpastas (cada subpasta = um autor)
- Arquivos devem ser `.txt` (texto plano)
- Mínimo recomendado: 10+ textos por autor

---

## Opção 3: Usar Google Colab para Baixar

```python
# Download automático via Python
import urllib.request
import zipfile

url = "http://kdd.ics.uci.edu/databases/reuters21578/reuters21578.tar.gz"
filename = "reuters21578.tar.gz"

print("Baixando dataset...")
urllib.request.urlretrieve(url, filename)
print("✅ Download concluído!")

# Extrair
import tarfile
with tarfile.open(filename) as tar:
    tar.extractall()
print("✅ Extração concluída!")
```

---

## Como Usar o Simulador com Seus Dados

1. **Organize seus textos** conforme estrutura acima
2. **Acesse o simulador**: https://gledisonandrade.github.io/simulador-de-leitura-de-dados/
3. **Clique em "Selecione a pasta"**
4. **Navegue até sua pasta raiz** (aquela que contém as subpastas de autores)
5. **Clique em "Selecionar Pasta"**
6. **Configure k e iterações**
7. **Clique em "Executar Simulação"**

---

## Dicas de Uso

### Para Iniciantes
- Use k = 10-15
- Comece com 10 iterações
- Use distância **Cosseno**
- Comece com 50-100 documentos

### Para Exploração Avançada
- Teste k = 5, 10, 15, 20, 25, 50
- Aumente iterações para 20-30
- Compare Cosseno vs Euclidiana
- Use todo o dataset (2500 docs)

### Métricas de Referência
| Dataset | k | Distância | Pureza Esperada |
|---------|---|-----------|-----------------|
| Reuters C50 | 10 | Cosseno | 55-70% |
| Reuters C50 | 15 | Cosseno | 60-75% |
| Reuters C50 | 50 | Cosseno | 70-85% |

---

## Problemas Comuns

### "Nenhum arquivo .txt encontrado!"
- ✅ Verifique se selecionou a pasta raiz (com subpastas)
- ✅ Certifique-se de que os arquivos têm extensão `.txt`
- ✅ Tente com um dataset menor primeiro

### "O simulador está lento"
- ✅ Use um dataset menor (100-500 docs)
- ✅ Diminua k (tente 5-10)
- ✅ Use Firefox ou Chrome mais recentes

### "Pureza muito baixa"
- ✅ Tente aumentar k (20-30-40)
- ✅ Verifique se os autores têm estilos muito similares
- ✅ Tente com distância Euclidiana

---

## Datasets Alternativos

Você pode usar o simulador com qualquer coleção de textos:

- **20Newsgroups**: Categorias de notícias
- **Wikipedia**: Artigos por tópico
- **SQuAD**: Textos em inglês
- **Seus próprios artigos**: Blogs, PDFs convertidos em TXT

Apenas organize em subpastas!

---

## Próximos Passos

1. ✅ Baixe o dataset
2. ✅ Acesse o simulador
3. ✅ Carregue os dados
4. ✅ Experimente com diferentes parâmetros
5. ✅ Analise os resultados
6. ✅ Escreva suas conclusões para o trabalho acadêmico

---

**Bom trabalho! 🚀**
