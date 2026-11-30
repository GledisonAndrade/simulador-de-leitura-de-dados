# 🎯 Simulador K-Means - Análise de Leitura de Dados

Um simulador interativo e responsivo do algoritmo **K-Means** para análise de clustering de documentos de texto usando o dataset **Reuters C50**.

**🔗 Acesse o site:** [https://gledisonandrade.github.io/simulador-de-leitura-de-dados/simulador-completo.html](https://gledisonandrade.github.io/simulador-de-leitura-de-dados/simulador-completo.html)

---

## ⚡ NOVO: Arquivo Autocontido (HTML Único)

✨ **Versão simplificada que funciona sem dependências!**

📥 **Arquivo:** [`simulador-completo.html`](simulador-completo.html) (35.5 KB)
- ✅ HTML + CSS + JavaScript tudo em um único arquivo
- ✅ Sem pastas `css/` ou `js/` necessárias
- ✅ 100% funcional offline
- ✅ Responsivo (mobile, tablet, desktop)

**Para usar:**
1. Baixe o arquivo `simulador-completo.html`
2. Abra com seu navegador (Chrome, Firefox, Edge)
3. Pronto! Funciona imediatamente!

👉 **[Leia o guia de download completo →](GUIA_DOWNLOAD.md)**

---

## 📋 Índice

- [Visão Geral](#visão-geral)
- [Conceitos Implementados](#conceitos-implementados)
- [Como Usar](#como-usar)
- [Pipeline de Processamento](#pipeline-de-processamento)
- [Parâmetros](#parâmetros)
- [Interpretando Resultados](#interpretando-resultados)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Especificações Técnicas](#especificações-técnicas)

---

## 🎯 Visão Geral

Este projeto é um **simulador educacional** que demonstra:

✅ **Leitura de dados** em larga escala (centenas de arquivos)  
✅ **Processamento de linguagem natural** (NLP - Natural Language Processing)  
✅ **Extração de features** com TF-IDF esparso  
✅ **Algoritmo de clustering** K-Means com inicialização k-means++  
✅ **Avaliação de modelos** com métrica de pureza  
✅ **Interface responsiva** para desktop e mobile  

### Dataset: Reuters C50

| Aspecto | Valor |
|--------|-------|
| **Documentos** | ~2.500 artigos de notícias |
| **Autores** | 50 jornalistas diferentes |
| **Docs por autor** | ~50 artigos cada |
| **Idioma** | Inglês |
| **Período** | 1996-1997 |
| **Formato** | Texto plano (.txt) |

---

## 🧠 Conceitos Implementados

### 1. **Leitura de Dados** 📂
- Carregamento assíncrono de arquivos `.txt`
- Extração automática do autor a partir da estrutura de diretórios
- Suporte a pastas com múltiplas subpastas

### 2. **Tokenização e Pré-processamento** 🔤
```
Texto original
    ↓
Converter para minúsculas
    ↓
Remover caracteres especiais
    ↓
Dividir em palavras (tokens)
    ↓
Filtrar stopwords (artigos, preposições)
    ↓
Tokens limpos
```

**Stopwords removidas:** a, an, the, and, or, but, if, then, else, of, to, in, on, at, for, with, by, from, as, is, are, was, were, be, been, being, this, that, these, those, it, its, he, she, they, we, you, i, not, no, do, does, did, have, has, had, will, would, can, could, should, may, might, must

### 3. **TF-IDF (Term Frequency - Inverse Document Frequency)** 📊

**Fórmula:**
```
TF(termo, doc) = Frequência do termo no documento
IDF(termo) = log(Total de documentos / Documentos contendo o termo)
TF-IDF = TF × IDF
```

**Vantagens:**
- Dá peso maior a palavras raras e importantes
- Reduz a importância de palavras muito comuns
- Implementação esparsa (apenas termos com peso > 0)

### 4. **Normalização L2** 📐
Cada vetor é normalizado para ter magnitude 1:
```
Vetor_normalizado = Vetor / ||Vetor||
```
Isso garante comparabilidade entre vetores de diferentes tamanhos.

### 5. **K-Means com k-means++** 🎯
O algoritmo segue as etapas:
1. **Inicialização k-means++**: Escolha inteligente de centroides iniciais
2. **Atribuição**: Cada documento é assinalado ao centroide mais próximo
3. **Atualização**: Recalcular centroides como média dos documentos do cluster
4. **Convergência**: Repetir até que nenhum documento mude de cluster

### 6. **Métricas de Distância** 📏

#### Cosseno (Recomendado para textos)
```
Distância_cosseno = 1 - (A · B / (||A|| × ||B||))
```
- Mede o ângulo entre vetores
- Ideal para dados de alta dimensão
- Independente da magnitude

#### Euclidiana
```
Distância_euclidiana = √(Σ(a_i - b_i)²)
```
- Distância geométrica tradicional
- Sensível à magnitude
- Pode ser afetada por outliers

### 7. **Pureza - Métrica de Avaliação** ✅
```
Pureza = Documentos_corretos_no_cluster / Total_documentos_no_cluster
```

Usa os labels de autores para avaliar qualidade:
- **Pureza > 70%** ✅ Excelente clustering
- **Pureza 40-70%** ⚠️ Aceitável
- **Pureza < 40%** ❌ Fraco - ajuste parâmetros

---

## 🚀 Como Usar

### 1. **Baixar o Dataset**

Acesse: [Reuters C50 Dataset](http://kdd.ics.uci.edu/databases/reuters21578/)

Ou use sua própria coleção de textos estruturada assim:
```
C50train/
├── Autor1/
│   ├── 1.txt
│   ├── 2.txt
│   └── ...
├── Autor2/
│   ├── 1.txt
│   ├── 2.txt
│   └── ...
└── ...
```

### 2. **Abrir o Simulador**

Visite: [https://gledisonandrade.github.io/simulador-de-leitura-de-dados/](https://gledisonandrade.github.io/simulador-de-leitura-de-dados/)

### 3. **Configurar Parâmetros**

| Parâmetro | Recomendação | Intervalo |
|-----------|-------------|----------|
| k (clusters) | 10-15 | 2-50 |
| Iterações | 10-20 | 1-50 |
| Distância | Cosseno | Cosseno / Euclidiana |

### 4. **Carregar Dados**

- Clique em "Selecione a pasta C50train"
- Selecione a pasta raiz que contém subpastas de autores
- O simulador automaticamente descobre todos os arquivos `.txt`

### 5. **Executar Simulação**

- Clique em "Executar Simulação"
- Monitore o progresso no console
- Aguarde os resultados

### 6. **Analisar Resultados**

- **Pureza Geral**: Qualidade geral do clustering
- **Tabela por Cluster**: Purity de cada cluster
- **Top Terms**: 10 palavras mais importantes
- **Documentos**: Lista de artigos em cada cluster

---

## 🔧 Pipeline de Processamento

```
Arquivos .txt
    ↓
[1] LEITURA → Carrega todos os documentos
    ↓
[2] TOKENIZAÇÃO → Divide em palavras, remove especiais
    ↓
[3] FILTRAGEM → Remove stopwords, termos muito curtos
    ↓
[4] CÁLCULO DE FREQUÊNCIA → TF e IDF
    ↓
[5] VETORIZAÇÃO → Mapas esparsos de termos
    ↓
[6] NORMALIZAÇÃO → L2 norm para comparabilidade
    ↓
[7] K-MEANS → Clustering com k-means++
    ↓
[8] AVALIAÇÃO → Cálculo de pureza
    ↓
[9] VISUALIZAÇÃO → Resultados no navegador
```

---

## ⚙️ Parâmetros

### Parâmetros de Filtragem de Termos

```javascript
Comprimento mínimo    = 3 caracteres
Frequência mínima     = 2 documentos (-md 2)
Frequência máxima     = 85% dos documentos (-maxDFPercent 85)
Stopwords removadas   = 40 palavras comuns em inglês
```

**Lógica:**
- Termos com menos de 2 ocorrências são muito específicos (ruído)
- Termos em > 85% dos docs são muito comuns (sem poder discriminatório)
- Stopwords não carregam significado semântico

### Parâmetros do Simulador

```
k: Número de clusters (padrão: 10)
   - Menor k: clusters maiores, mais genéricos
   - Maior k: clusters menores, mais específicos

Iterações: Máximo de iterações do K-Means (padrão: 10)
   - Mais iterações = convergência mais completa
   - Menos iterações = execução mais rápida

Distância: Métrica de similaridade (padrão: Cosseno)
   - Cosseno: melhor para textos
   - Euclidiana: tradicional, pode ser mais lenta
```

---

## 📊 Interpretando Resultados

### Exemplo de Saída

```
Pureza Geral: 65.3%

| Cluster | Autor Majoritário | Docs | Pureza |
|---------|------------------|------|--------|
| 0       | John Smith       | 25/40| 62.5%  |
| 1       | Jane Doe         | 32/45| 71.1%  |
| ...     | ...              | ...  | ...    |
```

### Top Terms por Cluster

Exemplo:
```
Cluster 0 (12 documentos):
📌 market (0.542)
📌 trade (0.489)
📌 economic (0.456)
📌 price (0.421)
📌 demand (0.398)
...
```

**Interpretação:**
- Palavras mais frequentes indicam o tema do cluster
- Pesos maiores = termos mais importantes
- Use para validar se clustering faz sentido

### Análise de Pureza

| Pureza | Interpretação | Ação |
|--------|-------------|------|
| > 80% | Excelente | Clustering muito bom |
| 70-80% | Muito Bom | Considerado satisfatório |
| 50-70% | Bom | Aceitável, mas pode melhorar |
| 30-50% | Fraco | Ajuste k ou verifique dados |
| < 30% | Muito Fraco | Revisione configurações |

---

## 📁 Estrutura do Projeto

```
simulador-de-leitura-de-dados/
├── index.html              # Página principal (HTML)
├── css/
│   └── style.css          # Estilos responsivos
├── js/
│   └── app.js             # Lógica do simulador
├── README.md              # Esta documentação
└── LICENSE                # Licença do projeto
```

### Arquivos Principais

**index.html** (11.7 KB)
- Estrutura semântica HTML5
- Navbar responsivo com hamburger menu
- Seção herói com call-to-action
- Painel de controle de simulação
- Console de execução em tempo real
- Documentação integrada
- Footer

**css/style.css** (12 KB)
- Design responsivo com CSS Grid e Flexbox
- Variáveis CSS para temas
- Breakpoints para mobile, tablet, desktop
- Animações suaves e transições
- Scroll bar customizado
- Suporte a 480px até 1200px+

**js/app.js** (12.7 KB)
- Menu responsivo com toggle
- Funções de leitura e processamento de arquivos
- Tokenização e filtragem de texto
- Cálculo de TF-IDF esparso
- Implementação completa do K-Means
- Inicialização k-means++
- Métricas de distância (cosseno e euclidiana)
- Cálculo de pureza
- Renderização de resultados
- Console com logs em tempo real

---

## 🖥️ Especificações Técnicas

### Tecnologias Utilizadas

- **HTML5**: Semântica, Web APIs
- **CSS3**: Grid, Flexbox, Media Queries
- **JavaScript**: ES6+, Async/Await, Maps

### Compatibilidade

| Navegador | Versão Mínima |
|-----------|--------------|
| Chrome | 60+ |
| Firefox | 55+ |
| Safari | 12+ |
| Edge | 79+ |
| Mobile Safari | 12.2+ |

### Responsividade

```
Desktop (> 768px): Layout full com 2 colunas
Tablet (481-768px): Layout adaptado
Mobile (< 480px): Layout single-column, menu hamburger
```

### Performance

- **Leitura**: Async file reading para não bloquear UI
- **Vetorização**: Mapas esparsos para economia de memória
- **Distância**: Cálculos otimizados
- **Renderização**: Atualização incremental do DOM

### Complexidade Computacional

```
Leitura:          O(n × m)   [n docs, m palavras por doc]
Tokenização:      O(n × m)
TF-IDF:          O(n × v)   [v = tamanho do vocabulário]
K-Means:         O(k × n × v × iterações)
Pureza:          O(n)
```

---

## 🎓 Para Trabalho Acadêmico

Este projeto demonstra:

✅ **Conceitos de ML:**
- Clustering não-supervisionado
- Vetorização de texto
- Métricas de similaridade
- Avaliação de modelos

✅ **Processamento de Dados:**
- Leitura em larga escala
- Pré-processamento
- Feature engineering
- Normalização

✅ **Engenharia de Software:**
- Código bem estruturado
- Documentação completa
- Interface responsiva
- Performance otimizada

✅ **Tópicos para Trabalho:**
1. Comparação de métricas de distância
2. Impacto de k na qualidade do clustering
3. Análise de convergência
4. Influência de parâmetros de filtragem
5. Clustering de textos em português

---

## 📝 Licença

Este projeto é fornecido como material educacional.

---

## 🤝 Contribuições

Sugestões e melhorias são bem-vindas!

---

## 📚 Referências

- K-Means: [Stanford CS229](https://cs229.stanford.edu/)
- TF-IDF: [Scikit-learn Documentation](https://scikit-learn.org/)
- Reuters C50: [UCI Machine Learning Repository](https://archive.ics.uci.edu/ml/datasets/reuters-21578)
- NLP: [NLTK Book](https://www.nltk.org/book/)

---

**Desenvolvido para fins educacionais** 🎓

Última atualização: 2026
