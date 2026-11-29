// ============================================
// SIMULADOR K-MEANS - VERSÃO RESPONSIVA
// ============================================

// Menu responsivo
function setupResponsiveMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });
}

// ============================================
// SIMULADOR K-MEANS
// ============================================

const log = (m) => {
    const l = document.getElementById('log');
    l.innerHTML += m + '\n';
    l.scrollTop = l.scrollHeight;
};

// Stopwords em inglês
const STOP = new Set(
    "a an the and or but if then else of to in on at for with by from as is are was were be been being this that these those it its he she they we you i not no do does did have has had will would can could should may might must".split(" ")
);

function tokenize(text) {
    return text.toLowerCase()
        .replace(/[^a-zà-ú\s]/g, ' ')
        .split(/\s+/)
        .filter(t => t.length > 2 && !STOP.has(t));
}

// Leitura de arquivos
async function readFiles(fileList) {
    const docs = [];
    for (const f of fileList) {
        if (!f.name.endsWith('.txt') && f.type !== 'text/plain') continue;
        try {
            const text = await f.text();
            const parts = f.webkitRelativePath.split('/');
            const author = parts.length >= 3 ? parts[parts.length - 2] : 'desconhecido';
            docs.push({ author, path: f.webkitRelativePath, text });
        } catch (e) {
            console.error('Erro ao ler arquivo:', f.name, e);
        }
    }
    return docs;
}

// TF-IDF esparso
function buildTfIdf(docs) {
    log('📊 Tokenizando documentos...');
    const tokenized = docs.map(d => tokenize(d.text));

    log('📈 Calculando frequências...');
    const df = new Map();
    tokenized.forEach(tokens => {
        const seen = new Set(tokens);
        seen.forEach(t => df.set(t, (df.get(t) || 0) + 1));
    });

    log('🔍 Filtrando termos...');
    const N = docs.length;
    const vocab = new Map();
    let idx = 0;
    for (const [t, freq] of df) {
        if (freq < 2) continue;
        if (freq / N > 0.85) continue;
        vocab.set(t, idx++);
    }
    log(`✅ Vocabulário: ${vocab.size} termos únicos`);

    log('🔢 Calculando TF-IDF...');
    const vectors = tokenized.map(tokens => {
        const tf = new Map();
        tokens.forEach(t => { 
            if (vocab.has(t)) tf.set(t, (tf.get(t) || 0) + 1); 
        });
        
        const vec = new Map();
        for (const [t, count] of tf) {
            const idf = Math.log(N / df.get(t));
            vec.set(vocab.get(t), count * idf);
        }

        // Normalização L2
        let norm = 0;
        for (const v of vec.values()) norm += v * v;
        norm = Math.sqrt(norm) || 1;
        for (const [k, v] of vec) vec.set(k, v / norm);
        
        return vec;
    });

    log(`✅ Vetores normalizados: ${vectors.length} documentos`);
    return { vocab, vectors };
}

// Métricas de distância
function cosine(a, b) {
    let dot = 0;
    for (const [k, v] of a) {
        if (b.has(k)) dot += v * b.get(k);
    }
    return 1 - dot;
}

function euclidean(a, b) {
    let s = 0;
    const keys = new Set([...a.keys(), ...b.keys()]);
    for (const k of keys) {
        const d = (a.get(k) || 0) - (b.get(k) || 0);
        s += d * d;
    }
    return Math.sqrt(s);
}

// K-Means com k-means++
function kmeans(vectors, k, iters, distFn) {
    const n = vectors.length;
    
    // Inicialização k-means++
    log(`🌱 Inicializando centroides com k-means++...`);
    const centroids = [];
    centroids.push(new Map(vectors[Math.floor(Math.random() * n)]));
    
    while (centroids.length < k) {
        let best = -1, bestDist = -1;
        for (let i = 0; i < n; i++) {
            let dmin = Infinity;
            for (const c of centroids) {
                dmin = Math.min(dmin, distFn(vectors[i], c));
            }
            if (dmin > bestDist) { 
                bestDist = dmin; 
                best = i; 
            }
        }
        centroids.push(new Map(vectors[best]));
    }
    log(`✅ ${k} centroides inicializados`);

    let assignments = new Array(n).fill(0);
    
    log(`\n⚙️  Executando K-Means (${iters} iterações)...\n`);
    
    for (let it = 0; it < iters; it++) {
        // Atribuição
        let changed = 0;
        for (let i = 0; i < n; i++) {
            let best = 0, bestD = Infinity;
            for (let c = 0; c < k; c++) {
                const d = distFn(vectors[i], centroids[c]);
                if (d < bestD) { 
                    bestD = d; 
                    best = c; 
                }
            }
            if (assignments[i] !== best) { 
                assignments[i] = best; 
                changed++; 
            }
        }

        // Atualização de centroides
        const sums = Array.from({ length: k }, () => new Map());
        const counts = new Array(k).fill(0);
        for (let i = 0; i < n; i++) {
            const c = assignments[i];
            counts[c]++;
            for (const [t, v] of vectors[i]) {
                sums[c].set(t, (sums[c].get(t) || 0) + v);
            }
        }

        for (let c = 0; c < k; c++) {
            if (counts[c] === 0) continue;
            const newC = new Map();
            for (const [t, v] of sums[c]) {
                newC.set(t, v / counts[c]);
            }
            centroids[c] = newC;
        }

        const convergence = ((1 - changed/n) * 100).toFixed(1);
        log(`🔄 Iteração ${it + 1}/${iters}: ${changed} docs mudaram | Convergência: ${convergence}%`);
        
        if (changed === 0) {
            log(`✅ Algoritmo convergiu na iteração ${it + 1}!`);
            break;
        }
    }

    return { centroids, assignments };
}

// Cálculo de pureza
function purity(docs, assignments, k) {
    const clusters = Array.from({ length: k }, () => new Map());
    assignments.forEach((c, i) => {
        const a = docs[i].author;
        clusters[c].set(a, (clusters[c].get(a) || 0) + 1);
    });

    let correct = 0;
    const detail = clusters.map((m, c) => {
        let major = '', max = 0, total = 0;
        for (const [a, n] of m) { 
            total += n; 
            if (n > max) { 
                max = n; 
                major = a; 
            } 
        }
        correct += max;
        return { 
            cluster: c, 
            major, 
            max, 
            total, 
            purity: total ? (max / total) : 0 
        };
    });

    return { 
        overall: correct / docs.length, 
        detail 
    };
}

// Renderização de resultados
function renderResults(docs, centroids, assignments, vocab, k, overallPurity, purityDetail) {
    const invVocab = new Map();
    for (const [t, i] of vocab) {
        invVocab.set(i, t);
    }

    const out = document.getElementById('out');

    // Seção de pureza
    const purityPercent = (overallPurity * 100).toFixed(1);
    const purityColor = purityPercent > 70 ? '#10b981' : purityPercent > 40 ? '#f59e0b' : '#ef4444';
    
    let purityHtml = `
        <div style="background: linear-gradient(135deg, ${purityColor}20 0%, ${purityColor}10 100%); 
                    border-left: 4px solid ${purityColor}; 
                    padding: 1.5rem; 
                    border-radius: 8px; 
                    margin-bottom: 2rem;">
            <h2 style="color: ${purityColor}; margin-bottom: 0.5rem;">📊 Pureza Geral: ${purityPercent}%</h2>
            <p style="color: #666; margin: 0;">
                ${purityPercent > 70 ? '✅ Excelente clustering!' : purityPercent > 40 ? '⚠️ Clustering aceitável' : '❌ Clustering fraco - tente aumentar k'}
            </p>
        </div>
    `;

    // Tabela de pureza
    purityHtml += `
        <table>
            <thead>
                <tr style="background: #f3f4f6;">
                    <th style="color: #1f2937; font-weight: 600;">Cluster</th>
                    <th style="color: #1f2937; font-weight: 600;">Autor Majoritário</th>
                    <th style="color: #1f2937; font-weight: 600;">Docs</th>
                    <th style="color: #1f2937; font-weight: 600;">Pureza</th>
                </tr>
            </thead>
            <tbody>
    `;

    purityDetail.forEach(d => {
        const purityPercent = (d.purity * 100).toFixed(1);
        purityHtml += `
            <tr>
                <td style="color: #2563eb; font-weight: 600;">${d.cluster}</td>
                <td>${d.major || 'N/A'}</td>
                <td>${d.max}/${d.total}</td>
                <td><strong style="color: ${d.purity > 0.7 ? '#10b981' : '#f59e0b'};">${purityPercent}%</strong></td>
            </tr>
        `;
    });

    purityHtml += `</tbody></table>`;
    
    const purityDiv = document.createElement('div');
    purityDiv.innerHTML = purityHtml;
    out.appendChild(purityDiv);

    // Clusters
    log(`\n📍 Renderizando ${k} clusters...`);
    
    for (let c = 0; c < k; c++) {
        const top = [...centroids[c].entries()]
            .sort((a, b) => b[1] - a[1])
            .slice(0, 10)
            .map(([i, w]) => `${invVocab.get(i)} (${w.toFixed(3)})`);

        const members = assignments
            .map((a, i) => a === c ? docs[i] : null)
            .filter(Boolean);

        const div = document.createElement('div');
        div.className = 'cluster';
        
        const membersList = members.slice(0, 20)
            .map(d => `<li>${d.path}</li>`)
            .join('');

        div.innerHTML = `
            <h3>🎯 Cluster ${c} — ${members.length} documentos</h3>
            <div style="margin: 1rem 0;">
                ${top.map(t => `<span class="term">${t}</span>`).join('')}
            </div>
            <details>
                <summary>📄 Ver documentos (mostrando 20 de ${members.length})</summary>
                <ul style="margin-left: 1.5rem; list-style: none; padding-left: 0;">
                    ${membersList}
                </ul>
            </details>
        `;
        out.appendChild(div);
    }

    log(`\n✅ Simulação concluída com sucesso!`);
}

// Handler principal
document.getElementById('run').onclick = async () => {
    document.getElementById('out').innerHTML = '';
    document.getElementById('log').innerHTML = '';

    const files = document.getElementById('files').files;
    if (!files.length) {
        alert('❌ Por favor, selecione a pasta C50train');
        return;
    }

    try {
        log('🚀 Iniciando simulação...\n');
        log('📂 Lendo arquivos...');
        const docs = await readFiles(files);
        
        if (docs.length === 0) {
            log('❌ Nenhum arquivo .txt encontrado!');
            return;
        }

        log(`✅ ${docs.length} documentos lidos`);

        log('\n🔧 Pré-processamento de texto...');
        const { vocab, vectors } = buildTfIdf(docs);

        const k = +document.getElementById('k').value;
        const iters = +document.getElementById('iter').value;
        const distFn = document.getElementById('dist').value === 'cosine' ? cosine : euclidean;
        const distName = document.getElementById('dist').value === 'cosine' ? 'Cosseno' : 'Euclidiana';

        const t0 = performance.now();
        const { centroids, assignments } = kmeans(vectors, k, iters, distFn);
        const duration = (performance.now() - t0).toFixed(0);

        log(`\n⏱️  Tempo total: ${duration}ms`);

        log('\n🏆 Calculando métricas...');
        const { overall, detail } = purity(docs, assignments, k);

        log('🎨 Renderizando resultados...');
        renderResults(docs, centroids, assignments, vocab, k, overall, detail);

    } catch (error) {
        log(`\n❌ Erro: ${error.message}`);
        console.error(error);
    }
};

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
    setupResponsiveMenu();
    log('✅ Simulador pronto! Selecione a pasta C50train e clique em "Executar"');
});
