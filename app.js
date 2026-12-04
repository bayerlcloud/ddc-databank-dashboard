const TABS = [
  { id: "overview", label: "Visão Geral", kind: "overview" },
  { id: "architecture", label: "Arquitetura Proposta", kind: "architecture", file: "final_campaign_architecture.json",
    desc_text: "Proposta de estrutura: 1 campanha por unidade, grupos de anúncio por tema (STAG), BROAD match + Smart Bidding dentro de cada grupo. Baseado em CPL real, volume/CPC de mercado (DataForSEO) e doutrina oficial do Google (sem SKAG, sem grupo misturado)." },
  { id: "kw5", label: "Keywords (5+ leads)", kind: "table", file: "final_keywords_5plus_leads.json",
    cols: ["keyword","match_type","clicks","impressions","cost","leads","cpl"], sort: "cpl", desc:false,
    desc_text: "224 palavras-chave com mais de 5 leads, somando Alphaville + São Caetano + São Bernardo, exclui Santo André e Performance Max. Últimos 12 meses." },
  { id: "kwmarket", label: "Volume de Mercado (DataForSEO)", kind: "table", file: "final_keywords_market_data.json",
    cols: ["keyword","leads","cpl","volume_mercado","cpc_mercado","competicao","nosso_cpc_medio"], sort: "volume_mercado", desc:true,
    desc_text: "Cruzamento do nosso CPL real com volume de busca mensal e CPC de mercado via DataForSEO (dado real do Google Ads Keyword Planner, Brasil, 2076/pt). 192 das keywords convertedoras." },
  { id: "kwall", label: "Todas as Keywords", kind: "table", file: "final_keywords_all.json",
    cols: ["keyword","match_type","clicks","impressions","cost","leads","cpl"], sort: "cpl", desc:false,
    desc_text: "2.461 keywords distintas (texto+match type), somando as 3 unidades. Inclui as que nunca geraram lead." },
  { id: "kwpos", label: "Keywords Ativas por Unidade", kind: "table", file: "final_positive_keywords.json",
    cols: ["unit","keyword","match_type","campaign","ad_group"], sort: "unit", desc:false,
    desc_text: "10.150 linhas: toda keyword positiva ativa hoje, com a campanha e grupo de anúncio exatos onde está cadastrada." },
  { id: "negatives", label: "Negativas (Remover/Decidir/Manter)", kind: "negatives", file: "final_negatives.json",
    desc_text: "25.949 negativas de campanha+grupo, classificadas por um worker: REMOVE = já coberta por uma BROAD mais ampla na mesma campanha/grupo. DECIDE = colide com keyword positiva ativa em outra campanha da mesma unidade (pode ser proposital). MANTER = específica, sem conflito." },
  { id: "qs", label: "Quality Score", kind: "table", file: "final_quality_score.json",
    cols: ["keyword_text","match_type","quality_score","creative_quality","landing_page_quality","expected_ctr"], sort:"quality_score", desc:false,
    desc_text: "Índice de qualidade por keyword (1-10), qualidade do criativo/anúncio e da página de destino, CTR esperado." },
  { id: "searchterms", label: "Search Terms que converteram", kind: "table", file: "final_search_terms.json",
    cols: ["search_term","match_type","clicks","impressions","cost","conversions"], sort:"conversions", desc:true,
    desc_text: "Top 500 termos de busca reais (não a keyword cadastrada, o que a pessoa de fato digitou) que geraram conversão." },
  { id: "gcamp", label: "Google - Campanhas", kind: "table", file: "final_google_campaigns.json",
    cols: null, sort:null, desc_text: "Campanhas de Search das 3 unidades (exclui Santo André e Performance Max)." },
  { id: "gads", label: "Google - Anúncios", kind: "table", file: "final_google_ads.json",
    cols: null, sort:null, desc_text: "Anúncios (RSA) de Search das 3 unidades." },
  { id: "grecs", label: "Google - Recomendações", kind: "table", file: "final_google_recommendations.json",
    cols: null, sort:null, desc_text: "Recomendações nativas do Google Ads capturadas no último sync." },
  { id: "gdaily", label: "Google - Diário por Campanha", kind: "table", file: "final_google_daily.json",
    cols: ["campaign","date","cost","clicks","impressions","conversions"], sort:"date", desc:true,
    desc_text: "Série diária de custo/clique/impressão/conversão por campanha de Search." },
  { id: "mcamp", label: "Meta - Campanhas", kind: "table", file: "final_meta_campaigns.json",
    cols: null, sort:null, desc_text: "Campanhas de Meta Ads das 4 unidades." },
  { id: "mads", label: "Meta - Anúncios", kind: "table", file: "final_meta_ads.json",
    cols: null, sort:null, desc_text: "Anúncios/criativos de Meta Ads." },
  { id: "mdaily", label: "Meta - Diário por Campanha", kind: "table", file: "final_meta_daily.json",
    cols: ["unit","campaign","date","spend","clicks","impressions","conversions"], sort:"date", desc:true,
    desc_text: "Série diária de Meta Ads por campanha e unidade." },
  { id: "msum", label: "Meta - Resumo por Conta", kind: "table", file: "final_meta_summary.json",
    cols: null, sort:null, desc_text: "Totais históricos por conta de anúncio Meta." },
  { id: "ga4daily", label: "GA4 - Diário", kind: "table", file: "final_ga4_daily.json",
    cols: ["date","active_users","sessions","screen_page_views","key_events"], sort:"date", desc:true,
    desc_text: "Métricas diárias agregadas do GA4 (todos os sites DDC)." },
  { id: "ga4pages", label: "GA4 - Páginas mais vistas", kind: "table", file: "final_ga4_pages.json",
    cols: ["page_path","views","avg_dur","bounce"], sort:"views", desc:true,
    desc_text: "Top 100 páginas por visualização, com tempo médio e taxa de rejeição." },
  { id: "gsc", label: "Search Console", kind: "table", file: "final_search_console.json",
    cols: ["query","clicks","impressions","ctr","position"], sort:"clicks", desc:true,
    desc_text: "Top 200 queries organicas (Google Search) por clique." },
  { id: "ig", label: "Instagram - Posts Ranqueados", kind: "table", file: "final_ig_posts_ranked.json",
    cols: ["ts","caption","media_type","views","reach","likes","comments","shares","saved","score_conversao","permalink"], sort:"score_conversao", desc:true,
    desc_text: "220 posts dos últimos 6 meses. score_conversao = shares×10 + comments×5 + saved×4 + likes×1 (pesos por intenção de conversão)." },
];

const state = {};
let DATA = {};

function fmtVal(v, col){
  if (v === null || v === undefined) return "";
  if (typeof v === "number") {
    if (Number.isInteger(v)) return v.toLocaleString("pt-BR");
    return v.toLocaleString("pt-BR", {minimumFractionDigits:2, maximumFractionDigits:2});
  }
  if (col && col.toLowerCase().includes("permalink") && typeof v === "string" && v.startsWith("http")) {
    return `<a href="${v}" target="_blank" rel="noopener">abrir</a>`;
  }
  let s = String(v);
  if (s.length > 140) s = s.slice(0,140) + "…";
  return s;
}

function buildTabs(){
  const nav = document.getElementById("tabs");
  TABS.forEach(t => {
    const b = document.createElement("button");
    b.textContent = t.label;
    b.onclick = () => selectTab(t.id);
    b.id = "tabbtn-" + t.id;
    nav.appendChild(b);
  });
}

async function loadFile(name){
  if (DATA[name]) return DATA[name];
  const res = await fetch("data/" + name);
  const json = await res.json();
  DATA[name] = json;
  return json;
}

async function selectTab(id){
  document.querySelectorAll("nav button").forEach(b => b.classList.remove("active"));
  document.getElementById("tabbtn-" + id).classList.add("active");
  const tab = TABS.find(t => t.id === id);
  const main = document.getElementById("main");
  main.innerHTML = `<div class="panel"><div class="desc">Carregando…</div></div>`;

  if (tab.kind === "overview") {
    renderOverview(main);
    return;
  }
  if (tab.kind === "negatives") {
    const data = await loadFile(tab.file);
    renderNegatives(main, tab, data);
    return;
  }
  if (tab.kind === "architecture") {
    const data = await loadFile(tab.file);
    renderArchitecture(main, tab, data);
    return;
  }
  const data = await loadFile(tab.file);
  const cols = tab.cols || (data.length ? Object.keys(data[0]) : []);
  if (!state[id]) state[id] = { sort: tab.sort || cols[0], desc: !!tab.desc, search: "", page: 0 };
  renderTable(main, tab, data, cols, state[id]);
}

function filterSortPaginate(data, cols, s){
  let rows = data;
  if (s.search) {
    const q = s.search.toLowerCase();
    rows = rows.filter(r => cols.some(c => String(r[c] ?? "").toLowerCase().includes(q)));
  }
  if (s.sort) {
    rows = [...rows].sort((a,b) => {
      let av = a[s.sort], bv = b[s.sort];
      if (av === null || av === undefined) av = s.desc ? -Infinity : Infinity;
      if (bv === null || bv === undefined) bv = s.desc ? -Infinity : Infinity;
      if (typeof av === "string") av = av.toLowerCase();
      if (typeof bv === "string") bv = bv.toLowerCase();
      if (av < bv) return s.desc ? 1 : -1;
      if (av > bv) return s.desc ? -1 : 1;
      return 0;
    });
  }
  const total = rows.length;
  const perPage = 50;
  const maxPage = Math.max(0, Math.ceil(total / perPage) - 1);
  s.page = Math.min(s.page, maxPage);
  const pageRows = rows.slice(s.page * perPage, s.page * perPage + perPage);
  return { pageRows, total, maxPage, perPage };
}

function renderTable(main, tab, data, cols, s){
  const { pageRows, total, maxPage, perPage } = filterSortPaginate(data, cols, s);
  main.innerHTML = `
    <div class="panel">
      <h2>${tab.label}</h2>
      <div class="desc">${tab.desc_text || ""}</div>
      <div class="controls">
        <input type="text" id="search" placeholder="Buscar..." value="${s.search}">
        <span class="count">${total.toLocaleString("pt-BR")} linhas</span>
      </div>
      <div class="tablewrap">
        <table>
          <thead><tr>${cols.map(c => `<th data-col="${c}" class="${s.sort===c?'sorted':''}">${c}${s.sort===c?(s.desc?' ↓':' ↑'):''}</th>`).join("")}</tr></thead>
          <tbody>
            ${pageRows.map(r => `<tr>${cols.map(c => `<td>${fmtVal(r[c], c)}</td>`).join("")}</tr>`).join("")}
          </tbody>
        </table>
      </div>
      <div class="pager">
        <button id="prevp" ${s.page<=0?"disabled":""}>&larr; anterior</button>
        <span style="color:var(--muted);font-size:12px;">página ${s.page+1} de ${maxPage+1}</span>
        <button id="nextp" ${s.page>=maxPage?"disabled":""}>próxima &rarr;</button>
      </div>
    </div>
  `;
  main.querySelector("#search").oninput = (e) => { s.search = e.target.value; s.page = 0; renderTable(main, tab, data, cols, s); };
  main.querySelectorAll("th").forEach(th => th.onclick = () => {
    const c = th.dataset.col;
    if (s.sort === c) s.desc = !s.desc; else { s.sort = c; s.desc = false; }
    s.page = 0;
    renderTable(main, tab, data, cols, s);
  });
  main.querySelector("#prevp").onclick = () => { s.page--; renderTable(main, tab, data, cols, s); };
  main.querySelector("#nextp").onclick = () => { s.page++; renderTable(main, tab, data, cols, s); };
}

async function renderNegatives(main, tab, data){
  const bucket = state.negBucket || "remove";
  const cols = ["unit","level","keyword","match_type","campaign","ad_group","redundant_vs"];
  if (!state.negState) state.negState = {
    remove: { sort:"unit", desc:false, search:"", page:0 },
    decide: { sort:"unit", desc:false, search:"", page:0 },
    manter: { sort:"unit", desc:false, search:"", page:0 },
  };
  const s = state.negState[bucket];
  const rows = data[bucket];
  const { pageRows, total, maxPage } = filterSortPaginate(rows, cols, s);
  const tagClass = {remove:"remove", decide:"decide", manter:"manter"}[bucket];
  const tagLabel = {remove:"REMOVER", decide:"DECIDIR", manter:"MANTER"}[bucket];
  main.innerHTML = `
    <div class="panel">
      <h2>Negativas &mdash; ${tab.desc_text}</h2>
      <div class="controls">
        <select id="bucketsel">
          <option value="remove" ${bucket==="remove"?"selected":""}>REMOVER (${data.remove.length.toLocaleString("pt-BR")})</option>
          <option value="decide" ${bucket==="decide"?"selected":""}>DECIDIR (${data.decide.length.toLocaleString("pt-BR")})</option>
          <option value="manter" ${bucket==="manter"?"selected":""}>MANTER (${data.manter.length.toLocaleString("pt-BR")})</option>
        </select>
        <input type="text" id="search" placeholder="Buscar..." value="${s.search}">
        <span class="count">${total.toLocaleString("pt-BR")} linhas <span class="tag ${tagClass}">${tagLabel}</span></span>
      </div>
      <div class="tablewrap">
        <table>
          <thead><tr>${cols.map(c => `<th data-col="${c}" class="${s.sort===c?'sorted':''}">${c}${s.sort===c?(s.desc?' ↓':' ↑'):''}</th>`).join("")}</tr></thead>
          <tbody>${pageRows.map(r => `<tr>${cols.map(c => `<td>${fmtVal(r[c], c)}</td>`).join("")}</tr>`).join("")}</tbody>
        </table>
      </div>
      <div class="pager">
        <button id="prevp" ${s.page<=0?"disabled":""}>&larr; anterior</button>
        <span style="color:var(--muted);font-size:12px;">página ${s.page+1} de ${maxPage+1}</span>
        <button id="nextp" ${s.page>=maxPage?"disabled":""}>próxima &rarr;</button>
      </div>
    </div>
  `;
  main.querySelector("#bucketsel").onchange = (e) => { state.negBucket = e.target.value; renderNegatives(main, tab, data); };
  main.querySelector("#search").oninput = (e) => { s.search = e.target.value; s.page = 0; renderNegatives(main, tab, data); };
  main.querySelectorAll("th").forEach(th => th.onclick = () => {
    const c = th.dataset.col;
    if (s.sort === c) s.desc = !s.desc; else { s.sort = c; s.desc = false; }
    s.page = 0;
    renderNegatives(main, tab, data);
  });
  main.querySelector("#prevp").onclick = () => { s.page--; renderNegatives(main, tab, data); };
  main.querySelector("#nextp").onclick = () => { s.page++; renderNegatives(main, tab, data); };
}

function renderArchitecture(main, tab, data){
  main.innerHTML = `
    <h2 style="margin:0 0 4px;font-size:16px;">${tab.label}</h2>
    <div class="desc" style="margin-bottom:16px;">${tab.desc_text || ""}</div>
    <div class="arch-list">
      ${data.map((g, i) => `
        <details class="arch-item" ${i===0 ? "open" : ""}>
          <summary>
            <span class="arch-num">${String(i+1).padStart(2,"0")}</span>
            <span class="arch-title">${g.grupo}</span>
            <span class="arch-match">${g.match}</span>
            <span class="arch-count">${g.keywords.length} keywords</span>
          </summary>
          <div class="arch-body">
            <div class="arch-row"><span class="arch-label">Intenção</span><span>${g.intencao}</span></div>
            <div class="arch-row"><span class="arch-label">Landing page</span><span>${g.landing}</span></div>
            <div class="arch-row"><span class="arch-label">Observação</span><span>${g.observacao}</span></div>
            <div class="arch-row"><span class="arch-label">Keywords</span>
              <ul class="arch-kwlist">
                ${g.keywords.map(k => `<li>${k}</li>`).join("")}
              </ul>
            </div>
            ${g.pesquisa_regional ? `
            <div class="arch-row"><span class="arch-label">Pesquisa Regional</span>
              <div style="width:100%;">
                <div class="regional-src">${g.pesquisa_regional.fonte}</div>
                <div class="tablewrap" style="max-height:none;">
                  <table>
                    <thead><tr>${g.pesquisa_regional.colunas.map(c => `<th>${c}</th>`).join("")}</tr></thead>
                    <tbody>
                      ${g.pesquisa_regional.linhas.map(row => `<tr>${row.map(cell => `<td>${cell}</td>`).join("")}</tr>`).join("")}
                    </tbody>
                  </table>
                </div>
                ${g.pesquisa_regional.achados ? `<div class="regional-achados">${g.pesquisa_regional.achados}</div>` : ""}
              </div>
            </div>
            ` : ""}
          </div>
        </details>
      `).join("")}
    </div>
  `;
}

async function renderOverview(main){
  const [metaSum, gDaily, mDaily, ga4Daily, kw5] = await Promise.all([
    loadFile("final_meta_summary.json"),
    loadFile("final_google_daily.json"),
    loadFile("final_meta_daily.json"),
    loadFile("final_ga4_daily.json"),
    loadFile("final_keywords_5plus_leads.json"),
  ]);
  const gSpend = gDaily.reduce((s,r)=>s+(r.cost||0),0);
  const gConv = gDaily.reduce((s,r)=>s+(r.conversions||0),0);
  const mSpend = mDaily.reduce((s,r)=>s+(r.spend||0),0);
  const mConv = mDaily.reduce((s,r)=>s+(r.conversions||0),0);
  const ga4Sessions = ga4Daily.reduce((s,r)=>s+(r.sessions||0),0);
  const bestKw = kw5[0];

  main.innerHTML = `
    <div class="kpi-row">
      <div class="kpi"><div class="label">Google Ads - gasto</div><div class="value">R$ ${gSpend.toLocaleString("pt-BR",{minimumFractionDigits:0,maximumFractionDigits:0})}</div></div>
      <div class="kpi"><div class="label">Google Ads - leads</div><div class="value">${gConv.toLocaleString("pt-BR",{maximumFractionDigits:0})}</div></div>
      <div class="kpi"><div class="label">Meta Ads - gasto</div><div class="value">R$ ${mSpend.toLocaleString("pt-BR",{minimumFractionDigits:0,maximumFractionDigits:0})}</div></div>
      <div class="kpi"><div class="label">Meta Ads - conversões</div><div class="value">${mConv.toLocaleString("pt-BR",{maximumFractionDigits:0})}</div></div>
      <div class="kpi"><div class="label">GA4 - sessões (30d)</div><div class="value">${ga4Sessions.toLocaleString("pt-BR")}</div></div>
      <div class="kpi"><div class="label">Keywords com 5+ leads</div><div class="value">${kw5.length}</div></div>
    </div>
    <div class="panel">
      <h2>Melhor keyword (menor CPL, 5+ leads)</h2>
      <div class="desc">"${bestKw.keyword}" [${bestKw.match_type}] &mdash; ${bestKw.leads} leads, CPL R$ ${bestKw.cpl.toFixed(2)}</div>
    </div>
    <div class="panel">
      <h2>O que tem aqui</h2>
      <div class="desc">
        Use as abas acima para navegar: Google Ads (keywords, negativas, quality score, search terms, campanhas, recomendações, diário),
        Meta Ads (campanhas, anúncios, diário, resumo por conta), GA4, Search Console e Instagram orgânico (220 posts ranqueados por score de conversão).
        Todo campo em toda tabela é clicável pra ordenar, e tem busca livre.
      </div>
    </div>
  `;
}

buildTabs();
selectTab("architecture");
