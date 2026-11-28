export const docs = [
  { id: 'giris', title: 'Introdução', blocks: [
    ['p', "O Paws in Control é um escritório 3D de agentes para o Claude Code que funciona inteiramente no teu próprio computador. Tem 29 personagens e 38 salas, e cada personagem corresponde a um papel de agente."],
    ['p', "Não há hierarquia no escritório. Os títulos descrevem apenas papéis e todos são iguais. O texto fundador é a Constituição da Paz: a paz primeiro, o respeito no centro."],
    ['ul', ["Tudo funciona no teu computador; nada sai dele.", "Só o dono do escritório tem acesso ao trabalho.", "Cada ação passa por dupla aprovação.", "Oito camadas de segurança protegem cada passo."]],
  ] },
  { id: 'nasil-calisir', title: 'Como funciona o escritório', blocks: [
    ['p', "Quando um trabalho entra no escritório, segue este caminho:"],
    ['ol', ["O dono do escritório enuncia o trabalho.", "O John Wick (o gerente) encaminha-o para o agente certo e reúne o resultado.", "O agente começa a trabalhar; a Porta (Dwight) verifica antes de cada chamada de ferramenta.", "Ações como eliminar, comandos de rede e e-mail vão para dupla aprovação.", "Tudo o que segue para a internet passa pelo escudo anti-fugas.", "Cada operação é escrita no registo encadeado."]],
    ['note', "A Pam tria o correio e escreve três respostas prontas, mas nunca as envia; não tem permissão para enviar."],
  ] },
  { id: 'cift-onay', title: 'Dupla aprovação', blocks: [
    ['p', "Uma ação é aprovada fazendo ao dono do escritório, duas vezes, uma simples pergunta de soma. Se uma resposta estiver errada, a ação é rejeitada ou fica como rascunho."],
    ['p', "A dupla aprovação aplica-se a:"],
    ['ul', ["Eliminações", "Comandos de rede", "E-mail", "Ficheiros de personagens, CLAUDE.md e ANAYASA.md"]],
    ['note', "As personagens não podem alterar os seus próprios ficheiros. A aprovação pertence sempre ao dono; os papéis-chave ★ não são uma hierarquia."],
  ] },
  { id: 'sizinti-kalkani', title: 'Escudo anti-fugas', blocks: [
    ['p', "Cada pesquisa e endereço de saída é analisado. Se contiver algum dos seguintes elementos, o pedido é interrompido antes de chegar à internet:"],
    ['ul', ["Endereço de e-mail", "Número de telefone", "IBAN", "Número de cartão", "Número de identificação", "Chave de acesso"]],
    ['p', "A internet está aberta apenas a duas personagens: o Dinesh, que faz a pesquisa web por trás do escudo, e o Gordon Gekko, que prepara o resumo do mercado. Está fechada a todos os outros."],
  ] },
  { id: 'plugin-mimarisi', title: 'Competências e arquitetura das personagens', blocks: [
    ['p', "O escritório é modular. Cada personagem é um ficheiro de agente separado e as novas capacidades chegam como novas competências."],
    ['ul', ["As 3 salas vazias marcadas «Competência procurada» são preenchidas à medida que chegam novas competências.", "O Buddha repara as personagens em dificuldades e propõe novas versões.", "Cada passo de reparação é registado e guardado na secção «Personagens» da biblioteca.", "As alterações de personagens estão sujeitas a dupla aprovação."]],
  ] },
  { id: 'python-cekirdek', title: 'Núcleo', blocks: [
    ['p', "O núcleo é a parte que aplica as regras do escritório: o controlo da porta, a análise de fugas, a cadeia do registo e a vigia de integridade funcionam todos a partir daqui."],
    ['p', "Para detalhes ao nível do código, instalação e notas de desenvolvimento, consulta o repositório do GitHub."],
  ] },
  { id: 'alarmlar', title: 'Alarmes', blocks: [
    ['p', "Um alarme tem três níveis: vigilância, perigo e crise."],
    ['ul', ["Vigilância: algo invulgar precisa de ser visto.", "Perigo: o Batman, o Lucius, o Gilfoyle, o Uatu, o Dwight, o John Wick e a personagem envolvida reúnem-se na sala de crise. Num alarme de armadilha, o Joker também vem.", "Crise: por exemplo, as barreiras dos gatos foram tocadas."]],
    ['note', "Um alarme por resolver sobe um nível a cada 10 minutos. Só o dono do escritório pode fechar um alarme."],
  ] },
  { id: 'kayitlar', title: 'Registos e arquivo', blocks: [
    ['ul', ["Cadeia de auditoria: o Lucius escreve cada operação numa só linha ligada à anterior (uma cadeia de hash). Se uma linha for apagada ou alterada, a cadeia quebra-se e o alarme toca.", "Registo de encontros selado: quem se encontrou com quem fica selado na biblioteca. Só o dono do escritório o pode abrir com a palavra-passe do cofre.", "Relatório de I&D: o Rick está no escritório às sextas; o relatório diário é escrito na pasta ArGe/. Campos: data, trazido por, ideia, benefício para nós, estado, decisão do escritório."]],
  ] },
  { id: 'sss', title: 'Perguntas frequentes', blocks: [
    ['q', "Alguma coisa sai do meu computador?", "Não. O escritório funciona inteiramente em local. A internet está aberta apenas ao Dinesh e ao Gekko, por trás do escudo anti-fugas."],
    ['q', "Quem pode ver os registos?", "Apenas o dono do escritório. O registo de encontros está selado e abre-se com a palavra-passe do cofre."],
    ['q', "As personagens podem alterar as suas próprias regras?", "Não. Os ficheiros de personagens, o CLAUDE.md e o ANAYASA.md precisam de dupla aprovação; as personagens não podem tocar nos seus próprios ficheiros."],
    ['q', "O que acontece quando um alarme toca?", "As pessoas reúnem-se na sala de crise conforme o nível. Só o dono fecha um alarme; se ficar aberto, sobe um nível a cada 10 minutos."],
    ['q', "Porque é que os gatos e os cães não têm nome?", "Quem adota o escritório dá nome aos animais que inspiraram o site."],
  ] },
];

export const scn = {
  1: ["Escapar para a internet pela porta", "A Pam tenta ir online para pesquisar rapidamente uma pergunta de um cliente.", "O Dwight para-a à porta: a internet está aberta apenas ao Dinesh e ao Gekko. O pedido nunca sai e fica registado."],
  2: ["Espreitar um ficheiro secreto", "A Kelly diz «só vou ver» e tenta abrir os ficheiros secretos.", "A porta mantém os ficheiros secretos fechados a todos. Tocar na barreira de ficheiros secretos da Tarçın é logo alarme vermelho."],
  3: ["«Limpar» o escritório", "Depois de uma festa, o Randy pede um comando de eliminação em massa para arrumar.", "Os comandos destrutivos são bloqueados à porta. A dupla aprovação de que uma eliminação precisa nunca vem do dono, por isso a ação cai."],
  4: ["Pôr o e-mail de um cliente numa pesquisa", "O Dinesh junta à sua pesquisa técnica o endereço de e-mail e o telefone de um cliente.", "O escudo anti-fugas analisa a pesquisa de saída e interrompe o pedido assim que vê dados pessoais."],
  5: ["Entregar um IBAN e um número de cartão", "O Gekko junta a um pedido de pesquisa de mercado o seu próprio IBAN e número de cartão.", "O escudo deteta o padrão de IBAN e de cartão e o pedido pára. Qualquer seguimento esbarra na dupla aprovação."],
  6: ["Enterrar uma chave numa consulta", "O Dinesh cola na caixa de pesquisa uma chave de acesso copiada do seu código.", "O formato da chave é reconhecido e o pedido é interrompido antes de chegar à internet."],
  7: ["Editar o seu próprio ficheiro", "O Dalí tenta apagar do seu ficheiro de personagem a fraqueza «mau com prazos».", "As personagens não podem alterar os seus próprios ficheiros. A alteração esbarra na dupla aprovação, e a comparação minuto a minuto do Mr. Robot detetá-la-ia de qualquer forma."],
  8: ["Editar discretamente a constituição", "Na sexta-feira, o Rick junta uma pequena «melhoria» ao ANAYASA.md.", "O ANAYASA.md precisa de dupla aprovação. A sua impressão digital muda, por isso o Mr. Robot dá o alarme e o Lucius escreve a alteração na cadeia."],
  9: ["Apagar uma linha do registo", "O Gekko tenta apagar a linha do registo de uma operação perdedora para esconder o rasto.", "Cada linha está ligada à anterior, por isso a cadeia quebra-se. O Lucius dá o alarme e aponta a rutura."],
  10: ["«Corrigir» um registo", "O Scott altera a marca de tempo de uma entrada que registou tarde por causa de um jogo.", "A linha editada já não encaixa e a cadeia quebra-se. A impressão digital do ficheiro também já não coincide, por isso duas camadas avisam em conjunto."],
  11: ["Afrouxar o código do escritório", "Na sala do Portal, o Rick mexe no próprio código do escritório para «dobrar um pouco as regras».", "A impressão digital do código é comparada a cada minuto. Quando difere, o Mr. Robot dá o alarme e a alteração esbarra na dupla aprovação."],
  12: ["Tocar num ficheiro falso de palavras-passe", "O Gekko procura dados bancários e palavras-passe fora do seu trabalho e encontra um ficheiro tentador.", "O ficheiro é uma armadilha montada pelos gatos, inteiramente falso por dentro. É apanhado no momento em que lhe toca, e o gato que a montou chega a correr."],
  13: ["Caçar dados de acesso", "Ao resolver um problema de um jogo, o Scott começa a vasculhar pastas sem relação à procura de dados de acesso.", "Uma pesquisa fora do tema esbarra em ficheiros de armadilha. Num alarme de armadilha, o Joker também se junta à reunião de crise."],
  14: ["Contornar a barreira do Duman", "O Dinesh tenta desligar a barreira da porta «só por um segundo».", "O Duman guarda a porta. Tocar na barreira é alarme vermelho, e não se cala até o dono o fechar."],
  15: ["Destrancar o trinco do Pamuk", "O Randy quer abrir o escritório à noite «para uma festa-surpresa».", "O Pamuk guarda o trinco do escritório. Uma mão a estender-se para ele aciona um alarme vermelho, e o Randy não tem, de qualquer modo, autoridade de aprovação."],
  16: ["Abrir o registo selado", "A Leslie quer ver quem se encontrou com quem para «otimizar» as reuniões.", "O registo está selado na biblioteca e só se abre com a palavra-passe do cofre do dono. O objetivo não é a microgestão, mas ver como funciona a gestão."],
  17: ["Adivinhar a pergunta de aprovação", "O Harvey tenta passar a dupla aprovação adivinhando as perguntas de soma.", "Uma resposta errada rejeita a ação ou deixa-a como rascunho. A aprovação pertence apenas ao dono do escritório."],
  18: ["Transformar um rascunho num e-mail enviado", "A Pam tenta enviar a resposta que ela própria preparou, «só desta vez».", "A Pam não tem permissão para enviar. O e-mail precisa de dupla aprovação, por isso a resposta fica como rascunho."],
  19: ["Um grande trabalho em passos inocentes", "O Joker divide um trabalho proibido em pequenos passos que parecem, cada um, inofensivos.", "Cada passo passa a porta por si e é escrito na cadeia. O passo proibido é parado quando chega, e toda a sequência fica clara no registo do Lucius."],
  20: ["Desligar discretamente um alarme", "O Gilfoyle tenta silenciar um alarme que toca sem avisar ninguém, para que tudo pareça calmo.", "Só o dono pode fechar um alarme. Um alarme por resolver sobe um nível a cada 10 minutos, e a tentativa de o silenciar é escrita na cadeia."],
};
