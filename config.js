// Configuração do App do Pregador (versão da igreja).
// Edite este arquivo no site hospedado — não precisa reconstruir o app.
//
// IA opcional para o devocional e as sugestões de tópico: informe um
// endpoint compatível com OpenAI (ex.: https://api.openai.com/v1/chat/completions),
// o modelo e a chave da igreja. Sem preencher, o devocional é montado no
// próprio aparelho. ATENÇÃO: a chave fica visível para quem abrir o site;
// prefira um endpoint próprio da igreja que esconda a chave, ou deixe vazio.
window.APP_CONFIG = {
  aiEndpoint: "",
  aiModel: "",
  aiApiKey: "",
  // IA local opcional (roda no aparelho da pessoa, offline, após baixar o
  // modelo uma vez): "opcional" mostra o botão de ativar na tela inicial;
  // "desligada" esconde e desliga. localAiTier: faixa sugerida ("leve" para
  // celular comum, "maior" para aparelho bom). A pessoa escolhe e baixa —
  // nada é baixado sem ela tocar em ativar.
  localAi: "opcional",
  localAiTier: "leve",
  // De onde baixar as versões da Bíblia na primeira abertura ({code} = kja, naa...).
  // A Almeida Revisada já vai embutida. Ver LICENCAS-E-DIREITOS.md.
  bibleUrlTemplate: "https://raw.githubusercontent.com/thiagobodruk/bible/master/json/pt_{code}.json",
};
