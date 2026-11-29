# 📚 Simulador K-Means - Resumo Executivo para Trabalho Acadêmico

## 🎯 Objetivo do Projeto

Desenvolver um **simulador interativo** do algoritmo **K-Means** para análise de clustering de documentos de texto, demonstrando na prática conceitos de leitura de dados, processamento de linguagem natural e machine learning.

---

## 📊 O Que É O Projeto?

### Versão Curta (Para Apresentação)

Projeto educacional que implementa um **pipeline completo de machine learning**:
1. **Leitura de dados** em larga escala (2.500 documentos)
2. **Processamento de linguagem natural** (tokenização, filtragem de stopwords)
3. **Extração de features** com TF-IDF
4. **Clustering** com algoritmo K-Means
5. **Avaliação de modelos** com métrica de pureza

### Versão Detalhada (Para Relatório)

#### O Que Funciona

| Funcionalidade | Detalhes |
|---|---|
| **Leitura de Dados** | Carrega centenas de arquivos .txt assincrono |
| **Pré-processamento** | Tokenização, remoção de stopwords, limpeza |
| **Extração de Features** | TF-IDF esparso com normalização L2 |
| **Clustering** | K-Means com inicialização k-means++ |
| **Validação** | Métricas de pureza baseadas em labels de autores |
| **Visualização** | Interface responsiva com resultados em tempo real |
| **Interatividade** | Controles para ajustar k, iterações e distância |

#### Conceitos Implementados

1. **Processamento de Texto**
   - Tokenização automática
   - Remoção de stopwords em inglês
   - Limpeza de caracteres especiais

2. **Representação Vetorial**
   - TF-IDF (Term Frequency - Inverse Document Frequency)
   - Vetores esparsos (apenas termos relevantes)
   - Normalização L2 para comparabilidade

3. **Algoritmo K-Means**
   - Inicialização k-means++ (melhor convergência)
   - Atribuição iterativa de documentos a clusters
   - Atualização de centroides
   - Critério de convergência

4. **Métricas de Qualidade**
   - Pureza geral do clustering
   - Pureza por cluster
   - Visualização de termos representativos

---

## 🏗️ Arquitetura

### Fluxo de Dados

```
Dataset Reuters C50
       ↓
Leitura de Arquivos
       ↓
Tokenização
       ↓
Remoção de Stopwords
       ↓
TF-IDF Calculation
       ↓
Normalização L2
       ↓
K-Means Clustering
       ↓
Cálculo de Pureza
       ↓
Visualização de Resultados
```

### Componentes Principais

1. **Frontend** (100% navegador)
   - HTML5 para estrutura
   - CSS3 responsivo
   - JavaScript ES6+ para lógica

2. **Dataset**
   - Reuters C50 (opcional)
   - 2.500 documentos de notícias
   - 50 autores diferentes

3. **Algoritmos**
   - Tokenização com regex
   - TF-IDF com cálculos matemáticos
   - K-Means iterativo

---

## 💻 Como Usar

### Passo 1: Preparar o Ambiente
```
1. Acesse: https://gledisonandrade.github.io/simulador-de-leitura-de-dados/simulador-completo.html
   OU
   Baixe: simulador-completo.html e abra com navegador
```

### Passo 2: Preparar os Dados
```
1. Baixe Reuters C50: https://www.kaggle.com/datasets/pranavupadrashpu/reuters-c50-dataset
2. Descompacte a pasta C50train
3. Estrutura esperada:
   C50train/
   ├── AaronPressman/
   ├── AdamEntous/
   └── ... (outros autores)
```

### Passo 3: Executar
```
1. Clique em "Selecione a pasta C50train"
2. Escolha a pasta que você descompactou
3. Ajuste parâmetros:
   - k (número de clusters): 10-15 recomendado
   - iterações: 10-20 normal
   - distância: Cosseno (melhor para textos)
4. Clique "Executar Simulação"
5. Veja os resultados em tempo real!
```

---

## 📈 Resultados Esperados

### Métricas

| Métrica | Intervalo | Interpretação |
|---------|-----------|----------------|
| **Pureza Geral** | 0% - 100% | Qualidade do clustering |
| > 70% | Excelente | Clusters muito homogêneos |
| 40% - 70% | Aceitável | Clustering funcional |
| < 40% | Fraco | Necessário ajustar parâmetros |

### Interpretação de Resultados

- **Pureza alta** = Documentos do mesmo autor tendem a agrupar juntos
- **Termos principais** = Palavras que definem cada cluster
- **Documentos por cluster** = Distribuição dos dados

### Exemplo de Output

```
📊 Pureza Geral: 65.3%
✅ Clustering aceitável

Cluster 0: 32 documentos
- Top Terms: reuters, market, trading, volume, prices
- Autor Majoritário: AaronPressman (28/32 = 87.5%)

Cluster 1: 45 documentos
- Top Terms: president, congress, bill, senate, government
- Autor Majoritário: AdamEntous (38/45 = 84.4%)
...
```

---

## 🔬 Fundamentos Teóricos

### TF-IDF

**Fórmula:**
```
TF(t,d) = frequência de t em d
IDF(t) = log(N / df(t))
TF-IDF(t,d) = TF(t,d) × IDF(t)
```

**Vantagem:** Dá peso maior a palavras raras e importantes

### K-Means

**Algoritmo:**
1. Inicializar k centroides (k-means++ para melhor convergência)
2. Atribuir cada ponto ao centroide mais próximo
3. Recalcular centroides como média dos pontos
4. Repetir até convergência

**Complexidade:** O(n × k × i × d)
- n = número de documentos
- k = número de clusters
- i = iterações
- d = dimensionalidade

### Métricas de Distância

**Cosseno (Recomendado para textos):**
```
dist = 1 - (A · B) / (|A| × |B|)
Escala de 0 (idêntico) a 2 (oposto)
```

**Euclidiana:**
```
dist = √(Σ(a_i - b_i)²)
Distância geométrica tradicional
```

---

## 📋 Especificações Técnicas

| Aspecto | Especificação |
|---------|---------------|
| **Linguagem** | HTML5, CSS3, JavaScript ES6 |
| **Frameworks** | Nenhum (vanilla JS) |
| **Tamanho** | 35.5 KB (1 arquivo) |
| **Browsers** | Chrome 90+, Firefox 88+, Edge 90+, Safari 14+ |
| **Dependências** | Font Awesome (CDN para ícones) |
| **Responsividade** | Mobile (480px), Tablet (768px), Desktop (1200px+) |
| **Offline** | 100% funcional sem Internet |

---

## 🎓 Conceitos de Aprendizagem

Este projeto demonstra:

✅ **Estruturas de Dados**
- Mapas e Sets para armazenamento eficiente
- Vetores esparsos para economizar memória

✅ **Algoritmos**
- K-Means iterativo
- Inicialização k-means++
- Cálculos de distância

✅ **Processamento de Dados**
- Leitura assíncrona de arquivos
- Pré-processamento de texto
- Normalização de dados

✅ **Machine Learning**
- Clustering não-supervisionado
- Avaliação de modelos
- Validação com métricas

✅ **Web Development**
- JavaScript assíncrono
- DOM manipulation
- Interface responsiva

---

## 📚 Para Referências Acadêmicas

### Livros
- "Introduction to Information Retrieval" - Manning, Raghavan, Schütze
- "Machine Learning" - Tom Mitchell
- "Data Mining" - Witten, Frank, Hall

### Papers
- K-Means: MacQueen (1967)
- TF-IDF: Salton & Lesk (1968)
- K-Means++: Arthur & Vassilvitskii (2007)

### Dataset
- Reuters C50: https://www.kaggle.com/datasets/pranavupadrashpu/reuters-c50-dataset

---

## 🎯 Próximas Melhorias (Sugestões)

- [ ] Suporte para outros algoritmos (DBSCAN, Hierarchical)
- [ ] Mais métricas (silhueta, calinski-harabasz)
- [ ] Visualização em 2D (t-SNE, PCA)
- [ ] Download de resultados (CSV, JSON)
- [ ] Análise de convergência (gráficos)
- [ ] Suporte para múltiplos idiomas

---

## 📞 Contato

- **GitHub:** https://github.com/GledisonAndrade/simulador-de-leitura-de-dados
- **GitHub Pages:** https://gledisonandrade.github.io/simulador-de-leitura-de-dados/

---

## ✅ Conclusão

O Simulador K-Means é um projeto educacional completo que demonstra:

1. ✅ Leitura de dados em produção (2.500 arquivos)
2. ✅ Processamento de linguagem natural funcional
3. ✅ Implementação completa de algoritmo clássico
4. ✅ Avaliação com métricas apropriadas
5. ✅ Interface interativa e responsiva

**Pronto para apresentação, demonstração e discussão académica!** 🎉
