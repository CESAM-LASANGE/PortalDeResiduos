import { PageHero } from '../components/PageHero'
import type { Crumb } from '../components/Breadcrumbs'
import { ArrowRight, CalendarDays, ExternalLink, FileText, Link as LinkIcon, Newspaper } from 'lucide-react'
import { Link } from '../components/router'
import { numericFacts, sortByDate } from '../data/newsDate'

const ASSET = '/uploads/'
type Navigate = (to: string) => void

type NewsRecord = {
  slug: string
  title: string
  date: string
  category: string
  excerpt: string
  image: string
  facts: Array<{ label: string; value: string }>
  paragraphs: string[]
  source?: { label: string; href: string }
  links?: Array<{ label: string; href: string }>
}

export const newsRecords: NewsRecord[] = [
  {
    slug: 'sistema-estadual-de-logistica-reversa-de-embalagens-em-ms-tem-2-956-empresas-regulares',
    title: 'Sistema Estadual de Logística Reversa de Embalagens em MS tem 2.956 empresas regulares',
    date: '25 de outubro de 2021',
    category: 'Logística reversa',
    excerpt: 'Portarias do Imasul apresentam empresas, entidades gestoras e metas de logística reversa de embalagens em Mato Grosso do Sul.',
    image: `${ASSET}2021/10/logistica-reversa-ilust-1400x788.png`,
    facts: [{ label: 'Empresas regulares', value: '2.956' }, { label: 'Embalagens destinadas', value: '+16 mil t' }, { label: 'Sistema', value: 'Sisrev/MS' }],
    paragraphs: [
      'O Imasul publicou as Portarias 921, 922, 923 e 924, relacionadas ao Sisrev/MS, o Sistema de Logística Reversa de Embalagens de Mato Grosso do Sul. A Portaria nº 924/2021 traz a lista de 2.956 empresas ligadas a nove entidades gestoras que comprovaram as metas estabelecidas para o ano-base de 2019 por meio de seus relatórios anuais de desempenho.',
      'Ao todo, essas empresas destinaram à reciclagem mais de 16 mil toneladas de embalagens. A Portaria nº 922/2021 apresenta empresas cadastradas que ainda tinham pendências no sistema, enquanto a Portaria nº 923/2021 trata de empresas que deveriam se inscrever e comprovar o cumprimento da logística reversa.',
      'O não cumprimento das obrigações pode acarretar multa de R$ 5 mil a R$ 50 milhões, conforme o porte da empresa. O levantamento também registrou empresas com justificativas deferidas, justificativas indeferidas e entidades gestoras que não apresentaram comprovação integral das metas declaradas.',
      'A logística reversa consiste no retorno de materiais recicláveis ao ciclo produtivo e é um dos instrumentos da Política Nacional de Resíduos Sólidos. Em Mato Grosso do Sul, o sistema foi estruturado com a participação do Imasul, MPMS, TCE-MS, Semagro e setor produtivo.',
    ],
    links: [{ label: 'Diário Oficial — publicação original', href: 'https://www.spdo.ms.gov.br/diariodoe/Index/Download/DO10551_28_06_2021' }, { label: 'Acessar o Sisrev/MS', href: 'https://sisrev.imasul.ms.gov.br/acesso?destino=%2F' }],
  },
  {
    slug: 'uems-publica-edital-para-elaboracao-de-planos-de-coleta-seletiva-e-educacao-ambiental',
    title: 'UEMS publica Edital para Elaboração de Planos de Coleta Seletiva e Educação Ambiental',
    date: '25 de outubro de 2021',
    category: 'Convênio',
    excerpt: 'Edital da UEMS selecionou municípios para receber apoio técnico na elaboração de planos de coleta seletiva e educação ambiental.',
    image: `${ASSET}2021/10/uems.png`,
    facts: [{ label: 'Municípios previstos', value: '15' }, { label: 'Instrumentos', value: '2 planos' }, { label: 'Parceria', value: 'UEMS + MPMS' }],
    paragraphs: [
      'A Universidade Estadual de Mato Grosso do Sul publicou edital para beneficiar 15 prefeituras do Estado. A iniciativa consolida um trabalho conjunto entre MPMS e UEMS, com participação do Governo do Estado, UFMS, TCE-MS, Semagro e Imasul.',
      'As ações para elaboração dos Planos de Coleta Seletiva e dos Planos de Educação Ambiental seriam realizadas pela equipe de trabalho do projeto de pesquisa da UEMS, em consonância com o Termo de Convênio nº 1076/2020-UEMS/MPMS, no âmbito do Projeto Resíduos Sólidos: Disposição Legal.',
      'O apoio técnico aos municípios selecionados não envolvia repasse de recursos financeiros, materiais ou equipamentos. O objetivo principal era promover articulação e interação de ações direcionadas à proteção do meio ambiente.',
      'Entre os requisitos de elegibilidade estavam ser município sul-mato-grossense, possuir disposição final ambientalmente adequada, contar com plano municipal ou regional de resíduos dentro da vigência legal e comprovar estrutura técnico-administrativa mínima para acompanhar o projeto.',
    ],
    source: { label: 'Edital publicado pela UEMS', href: 'http://www.uems.br/editais_concursos/detalhes/c551639512896ac2184cfa5b340f33e1' },
  },
  {
    slug: 'promotor-de-justica-do-nucleo-ambiental-do-mpms-participa-do-lancamento-da-publicacao-da-obra-diretrizes-para-valoracao-de-danos-ambientais-no-cnmp',
    title: 'Promotor de Justiça do Núcleo Ambiental do MPMS participa do lançamento da publicação “Diretrizes para valoração de danos ambientais” no CNMP',
    date: '25 de outubro de 2021',
    category: 'Publicação técnica',
    excerpt: 'Luciano Furtado Loubet participou da apresentação das diretrizes do CNMP para valoração de danos ambientais.',
    image: `${ASSET}2021/10/Seminario-Residuos-Solidos-Imasul-9.jpg`,
    facts: [{ label: 'Instituição', value: 'CNMP' }, { label: 'Publicação', value: '7 capítulos' }, { label: 'Extensão', value: '+500 páginas' }],
    paragraphs: [
      'O Promotor de Justiça e Diretor do Núcleo Ambiental do MPMS, Luciano Furtado Loubet, participou virtualmente da apresentação das “Diretrizes para valoração de danos ambientais”, publicada pela Comissão do Meio Ambiente do Conselho Nacional do Ministério Público (CNMP).',
      'Durante o evento, o promotor e coordenador acadêmico da publicação destacou o trabalho de membros e servidores dos Ministérios Públicos Estaduais e Federais, além de técnicos de órgãos ambientais. A obra foi apresentada como uma primeira etapa de um trabalho que poderá ser complementado em outras temáticas.',
      'A iniciativa surgiu a partir de demandas dos colaboradores da Comissão do Meio Ambiente. Em 2020, um grupo de estudos foi criado e encerrou suas atividades com a elaboração do documento, voltado especialmente a membros e servidores do Ministério Público que atuam na defesa do meio ambiente.',
      'O material reúne métodos de valoração utilizados na atuação ministerial e busca compartilhar formas e estratégias para estudar e valorar o dano ambiental. Segundo o CNMP, a publicação pode contribuir para a defesa do direito ao meio ambiente saudável e equilibrado.',
    ],
  },
  {
    slug: 'em-5-anos-destinacao-adequada-de-residuos-solidos-aumentou-400-no-estado',
    title: 'Em 5 anos, destinação adequada de resíduos sólidos aumentou 400% no Estado',
    date: '25 de outubro de 2021',
    category: 'Resultados',
    excerpt: 'Levantamento apresentado em seminário mostrou a evolução da destinação adequada de resíduos sólidos nos municípios de Mato Grosso do Sul.',
    image: `${ASSET}2021/10/residuos.jpg`,
    facts: [{ label: 'Municípios adequados', value: '66 de 79' }, { label: 'Base comparativa', value: '16 em 2016' }, { label: 'Evolução', value: '4 vezes maior' }],
    paragraphs: [
      'Dos 79 municípios de Mato Grosso do Sul, 66 já dispunham de serviço adequado de destinação e disposição de resíduos sólidos. O número era quatro vezes maior do que o encontrado em 2016, quando apenas 16 municípios cumpriam as normas ambientais exigidas.',
      'O levantamento serviu de base para a elaboração do Projeto Resíduos Sólidos — Disposição Legal, resultado da parceria entre Semagro, Imasul, Tribunal de Contas do Estado e Ministério Público Estadual, com apoio da Assomasul, Assembleia Legislativa e universidades.',
      'Técnicos das instituições trabalharam na busca de soluções capazes de transformar a situação. O balanço foi apresentado durante o seminário “Desafios para Regionalização e Sustentabilidade dos Serviços de Resíduos Sólidos no Estado do Mato Grosso do Sul”, realizado no auditório do Imasul.',
      'O encontro também discutiu os desafios da regionalização e da sustentabilidade dos serviços, reunindo representantes estaduais, federais e especialistas do setor de limpeza pública e resíduos especiais.',
    ],
    source: { label: 'Matéria de referência da Semagro', href: 'https://www.semagro.ms.gov.br/wp-content/uploads/2021/09/residuos2.png' },
  },
  {
    slug: 'estado-de-ms-e-referencia-nacional-na-implantacao-de-logistica-reversa-de-embalagens-em-geral',
    title: 'Estado de MS é referência nacional na implantação de logística reversa de embalagens em geral',
    date: '16 de novembro de 2021',
    category: 'Logística reversa',
    excerpt: 'Instituições públicas e setor produtivo apresentaram resultados da implantação do Sistema de Logística Reversa de Embalagens em Geral em MS.',
    image: `${ASSET}2021/10/logistica-reversa-ilust.png`,
    facts: [{ label: 'Sistema', value: 'Sisrev/MS' }, { label: 'Articulação', value: 'MPMS + TCE-MS' }, { label: 'Tema', value: 'Embalagens' }],
    paragraphs: [
      'O MPMS, a Semagro e o TCE-MS realizaram uma live para apresentar os resultados da logística reversa de embalagens em geral em Mato Grosso do Sul. A implantação foi realizada pelo Projeto Resíduos Sólidos: Disposição Legal, articulado com o Imasul.',
      'Representantes das instituições destacaram que a implantação do sistema representa avanço ambiental e econômico, com potencial para gerar empregos e organizar um processo transparente que beneficia o Estado, as indústrias, o meio ambiente e a população.',
      'A iniciativa foi apresentada como exemplo de união de esforços entre instituições públicas e empresas que se preocupam com a destinação dos resíduos sólidos e com a qualidade de vida das próximas gerações.',
      'O Sisrev/MS foi desenvolvido como uma plataforma virtual customizada para atender às necessidades de Mato Grosso do Sul, apoiando o gerenciamento da logística reversa de embalagens em geral.',
    ],
  },
  {
    slug: 'porque-devemos-separar-e-descartar-corretamente-nossos-residuos',
    title: 'Por que devemos separar e descartar corretamente nossos resíduos?',
    date: '15 de dezembro de 2021',
    category: 'Educação ambiental',
    excerpt: 'A separação correta começa em casa e ajuda a evitar o desperdício de materiais recicláveis e o envio desnecessário aos aterros.',
    image: `${ASSET}2021/12/mpms-card-01-2.png`,
    facts: [{ label: 'Responsabilidade', value: 'Compartilhada' }, { label: 'Ação inicial', value: 'Separar em casa' }, { label: 'Destino', value: 'Cada resíduo' }],
    paragraphs: [
      'O mundo evolui e se desenvolve continuamente. Em 1950, éramos 2,5 bilhões de pessoas na Terra; hoje, somos 7,7 bilhões, e a expectativa da ONU é de 9,7 bilhões de pessoas até 2050. Com o crescimento da população e do consumo, também cresce a geração de resíduos.',
      'A responsabilidade pelo cuidado com os descartes é compartilhada entre todos os atores da cadeia. Como cidadãos, precisamos separar e descartar corretamente os resíduos que geramos. Segundo dados citados no conteúdo original, cada brasileiro gera em torno de 1,035 quilo de resíduos por dia.',
      'Cada tipo de resíduo tem um destino correto. Materiais com potencial de reciclagem devem ser separados para evitar que sejam desperdiçados e encaminhados aos aterros sanitários, que devem receber apenas materiais sem possibilidade de reaproveitamento.',
      'O primeiro passo é providenciar dois coletores: um para recicláveis e outro para não recicláveis. Depois, é preciso criar o hábito e incluir a cultura da reciclagem na rotina, observando as orientações da coleta e das organizações que recebem os materiais.',
    ],
    source: { label: 'Conteúdo publicado em A Crítica', href: 'https://www.acritica.net/editorias/geral/por-que-devemos-separar-e-descartar-corretamente-nossos-residuos/565885/' },
  },
  {
    slug: 'ms-tem-76-municipios-que-fazem-a-destinacao-adequada-de-residuos-solidos-urbanos-aponta-estudo-da-uniao',
    title: 'MS tem 76 municípios que fazem a destinação adequada de resíduos sólidos urbanos, aponta estudo da União',
    date: '20 de dezembro de 2025',
    category: 'Atualizações',
    excerpt: 'Mato Grosso do Sul figura entre os estados brasileiros mais avançados na destinação ambientalmente adequada dos resíduos sólidos urbanos.',
    image: `${ASSET}2025/12/Audiencia-Publica-Residuos-Solidos-7-1100x733.jpeg`,
    facts: [{ label: 'Municípios adequados', value: '76 de 79' }, { label: 'Percentual', value: '96,2%' }, { label: 'Contexto', value: 'Audiência pública' }],
    paragraphs: [
      'Mato Grosso do Sul figura entre os estados brasileiros mais avançados na destinação ambientalmente adequada dos resíduos sólidos urbanos. De acordo com levantamento apresentado durante a Audiência Pública sobre a Regionalização dos Serviços de Manejo de Resíduos Sólidos Urbanos, o Estado já conta com 76 dos 79 municípios, ou 96,2%, operando dentro dos parâmetros legais.',
      'O resultado reforça a importância da cooperação entre municípios, Estado, órgãos de controle, instituições de pesquisa e sociedade para consolidar soluções regionalizadas e sustentáveis para o manejo dos resíduos.',
    ],
    source: { label: 'Leia a publicação oficial da Semadesc', href: 'https://www.semadesc.ms.gov.br/ms-tem-76-municipios-que-fazem-a-destinacao-adequada-de-residuos-solidos-urbanos-aponta-estudo-da-uniao/' },
  },
  {
    slug: 'ms-lidera-inovacao-regulatoria-em-residuos-solidos-com-o-primeiro-selo-de-sustentabilidade-do-brasil',
    title: 'MS lidera inovação regulatória em resíduos sólidos com o primeiro Selo de Sustentabilidade do Brasil',
    date: '20 de dezembro de 2025',
    category: 'Atualizações',
    excerpt: 'A metodologia da AGEMS estabelece critérios técnicos, econômicos, sociais e ambientais para avaliar a sustentabilidade em resíduos sólidos.',
    image: `${ASSET}2025/12/cooperativa-reciclagem-maracaju3-e1756383239741-1400x788.jpeg`,
    facts: [{ label: 'Iniciativa', value: 'Selo de sustentabilidade' }, { label: 'Órgão', value: 'AGEMS' }, { label: 'Critérios', value: '4 dimensões' }],
    paragraphs: [
      'Mato Grosso do Sul deu um passo pioneiro no País ao implantar uma metodologia inédita para avaliação da Declaração de Sustentabilidade em Resíduos Sólidos. O trabalho, desenvolvido pela Agência Estadual de Regulação, estabelece critérios técnicos, econômicos, sociais e ambientais para a concessão do Selo de Sustentabilidade.',
      'A proposta busca reconhecer avanços, organizar indicadores e estimular uma visão integrada dos serviços de resíduos sólidos, aproximando regulação, planejamento público, proteção ambiental e qualidade de vida.',
    ],
    source: { label: 'Leia a publicação oficial da AGEMS', href: 'https://www.agems.ms.gov.br/ms-lidera-inovacao-regulatoria-em-residuos-solidos-com-o-primeiro-selo-de-sustentabilidade-do-brasil/' },
  },
  {
    slug: 'ampliacao-do-aterro-sanitario-em-dourados-sera-discutido-em-audiencia-publica-na-quinta-feira',
    title: 'Ampliação do aterro sanitário em Dourados será discutido em audiência pública na quinta-feira',
    date: '15 de dezembro de 2026',
    category: 'Licenciamento ambiental',
    excerpt: 'O Imasul realiza audiência pública sobre a ampliação do aterro sanitário da OCA Ambiental, em Dourados, na quinta-feira (17), às 19h.',
    image: `${ASSET}2021/07/ambiental-1536x1025.jpg`,
    facts: [{ label: 'Audiência', value: 'Quinta (17), 19h' }, { label: 'Licença atual', value: 'Até 80 t/dia' }, { label: 'Realização', value: 'Imasul' }],
    paragraphs: [
      'O Instituto de Meio Ambiente de Mato Grosso do Sul (Imasul) realiza na quinta-feira (17), às 19h, audiência pública sobre a ampliação do aterro sanitário da OCA Ambiental, em Dourados. O encontro será no auditório da Fatec Senai, na Rua Vinte de Dezembro, 2.445, no Jardim Rasslem, com transmissão ao vivo pelo canal do Imasul no YouTube.',
      'A audiência para apresentar o Relatório de Impacto Ambiental (Rima) é exigência legal no licenciamento de empreendimentos com potencial de significativa degradação ambiental, regulamentada principalmente pelas Resoluções Conama nº 001/1986 e nº 009/1987 e pela Lei Geral do Licenciamento Ambiental (Lei nº 15.190/2025). Aterros de grande porte ou com potencial de alto impacto exigem ainda o Estudo de Impacto Ambiental (EIA).',
      'Serão apresentados os efeitos previstos da ampliação e as medidas propostas para reduzir ou compensar os impactos. Depois de um intervalo, a empresa ou seu representante responde às perguntas cadastradas. As dúvidas, críticas e sugestões da população subsidiam a decisão do Imasul sobre o pedido de licença de instalação.',
      'O aterro fica no km 12 da MS-156, na zona rural de Dourados. A OCA Ambiental pede autorização para receber mais de 80 toneladas por dia de resíduos sólidos urbanos não perigosos, como o lixo doméstico comum. A licença atual autoriza até 80 toneladas diárias dessa categoria.',
      'O material da audiência aponta como possíveis impactos o aumento do tráfego de veículos, a geração de gases, a erosão do solo e alterações na qualidade das águas subterrâneas. Entre os benefícios previstos estão a ampliação da capacidade de destinação controlada dos rejeitos e a melhoria das condições sanitárias. O projeto propõe obras de contenção, tratamento de gases e efluentes e monitoramento da qualidade das águas superficiais e subterrâneas.',
      'Quem quiser enviar perguntas ou comentários pela internet precisa fazer inscrição prévia. A audiência começa às 19h, no horário de Mato Grosso do Sul.',
    ],
    source: { label: 'Leia a matéria original no Dourados Informa', href: 'https://douradosinforma.com.br/noticias/dourados/ampliacao-do-aterro-sanitario-em-dourados-sera-discutido-em-audiencia-publica-na-quinta-feira' },
    links: [{ label: 'Inscrição para participar pela internet', href: 'https://l1nk.dev/8eM1HEI' }],
  },
  {
    slug: 'tce-ms-lanca-portal-da-sustentabilidade-e-debate-gestao-de-residuos-solidos-nos-municipios',
    title: 'TCE-MS lança Portal da Sustentabilidade e debate gestão de resíduos sólidos nos municípios',
    date: '15 de dezembro de 2026',
    category: 'Controle externo',
    excerpt: 'A primeira edição da série Conexão Sustentável reforçou o papel do controle externo na construção de uma gestão pública sustentável.',
    image: `${ASSET}2021/07/tce-2-removebg-preview-1024x1024.png`,
    facts: [{ label: 'Municípios no portal', value: '79' }, { label: 'Série', value: 'Conexão Sustentável' }, { label: 'Realização', value: 'TCE-MS / DEGS' }],
    paragraphs: [
      'O Tribunal de Contas de Mato Grosso do Sul (TCE-MS), por meio da Diretoria Extraordinária de Gestão Sustentável (DEGS), realizou na terça-feira (15) a primeira edição da série Conexão Sustentável. O encontro virtual tratou dos desafios da gestão de resíduos sólidos nos municípios e marcou o lançamento do Portal da Sustentabilidade, plataforma criada para fortalecer a governança pública e a atuação do controle externo.',
      'O diretor da DEGS, conselheiro Waldir Neves, afirmou que a sustentabilidade deve fazer parte da agenda de todos os gestores públicos, como compromisso com as gerações atuais e futuras, e que cabe ao Tribunal orientar, incentivar boas práticas e fiscalizar a implementação dessas políticas.',
      'Com o tema “Gestão de resíduos sólidos: o papel dos municípios na construção de soluções sustentáveis”, Ruhan Charles da Silva Lima, membro da DEGS, apresentou alternativas para aprimorar os serviços municipais: o encerramento dos lixões, o fortalecimento da coleta seletiva, a inclusão de catadores e o aproveitamento dos resíduos orgânicos. A sustentabilidade econômico-financeira dos serviços e as possibilidades de captação de recursos também estiveram em pauta.',
      'O Portal da Sustentabilidade, apresentado pelo auditor de controle externo Leonardo Mira Marques, reúne informações, indicadores, mapas interativos e ferramentas para apoiar os gestores dos 79 municípios sul-mato-grossenses. Permite acompanhar a evolução dos municípios no Pacto pela Sustentabilidade e Resiliência Climática e traz informações sobre a destinação dos resíduos sólidos, alternativas de captação de recursos e oportunidades de capacitação. Mostra ainda como os Objetivos de Desenvolvimento Sustentável (ODS) estão integrados ao planejamento das ações de fiscalização do TCE-MS.',
    ],
    source: { label: 'Leia a publicação oficial do TCE-MS', href: 'https://www.tce.ms.gov.br/noticias/detalhes/8489/tce-ms-lanca-portal-da-sustentabilidade-e-debate-gestao-de-residuos-solidos-nos-municipios' },
    links: [{ label: 'Acessar o Portal da Sustentabilidade', href: 'https://sustentabilidade.tce.ms.gov.br/' }],
  },
  {
    slug: 'isencao-do-iptu-e-taxa-do-lixo-confira-o-que-muda-em-2027',
    title: 'Isenção do IPTU e taxa do lixo: confira o que muda em 2027',
    date: '15 de dezembro de 2026',
    category: 'Taxa do lixo',
    excerpt: 'Decretos de Campo Grande definem as regras da isenção do IPTU para programas habitacionais e a atualização de 4,47% da taxa do lixo em 2027.',
    image: `${ASSET}2021/07/recycle-scaled-1600x900.jpg`,
    facts: [{ label: 'Atualização da taxa', value: '4,47%' }, { label: 'Índice', value: 'IPCA-E' }, { label: 'Decreto da taxa', value: 'nº 16.855/2026' }],
    paragraphs: [
      'A Prefeitura de Campo Grande publicou na terça-feira (15) novos decretos com as regras da isenção do IPTU para famílias atendidas por programas habitacionais e da atualização da taxa do lixo para 2027.',
      'O decreto nº 16.855, publicado em 11 de dezembro de 2026, atualiza as tabelas da Taxa de Coleta, Remoção e Destinação de Resíduos Sólidos Domiciliares (TCRD), conhecida como taxa do lixo. A atualização é de 4,47%, percentual do Índice Nacional de Preços ao Consumidor Amplo Especial (IPCA-E). Segundo a Prefeitura, de 2026 para 2027 não houve aumento real da cobrança, apenas a atualização monetária pela inflação do período.',
      'O valor cobrado não é igual para todos os imóveis. Nos imóveis construídos, o cálculo considera a área edificada; nos terrenos sem construção, a área territorial.',
      'O diretor-executivo da Receita da Secretaria Municipal da Fazenda (Sefaz), Ricardo Dias, explica que os decretos tratam de assuntos distintos: um define os critérios da isenção do IPTU e o outro dá publicidade e transparência à atualização da tabela da taxa do lixo.',
      'O decreto nº 16.840, de 7 de dezembro de 2026, regulamenta a isenção do IPTU para famílias de programas habitacionais de interesse social, como o Minha Casa, Minha Vida, e para moradores de áreas de desfavelamento e de loteamentos sociais executados pelo Poder Público. O imóvel precisa respeitar o limite de valor venal e as condições do financiamento habitacional devem ser mantidas.',
      'O pedido vai até o último dia útil de dezembro do ano anterior ao da isenção; para 2027, o prazo termina no último dia útil de dezembro de 2026. São exigidos RG ou documento oficial com foto, CPF, certidão de matrícula atualizada do imóvel e cópia do contrato de financiamento habitacional vigente e de eventuais aditivos. A Sefaz analisa os pedidos e, reconhecido o benefício, a renovação é automática a cada ano, enquanto os requisitos forem cumpridos.',
    ],
    source: { label: 'Leia a publicação da Agência Municipal de Notícias de Campo Grande', href: 'https://www.campogrande.ms.gov.br/cgnoticias/noticia/isencao-do-iptu-e-taxa-do-lixo-confira-o-que-muda-em-2027/' },
  },
]


/** Ordem de leitura do portal: da mais recente para a mais antiga (capa e arquivo). */
export const newsByDate = sortByDate(newsRecords)

function NewsHero({ title, excerpt, image, date, category, crumbs }: Pick<NewsRecord, "title" | "excerpt" | "image" | "date" | "category"> & { crumbs?: Crumb[] }) { return <PageHero size="title" eyebrow={`${category} · ${date}`} title={title} description={excerpt} image={image} crumbs={crumbs} /> }

/** Trilha das notícias: no artigo, "Notícias" é o nível acima e o título não se repete. */
const newsCrumbs = (artigo = false): Crumb[] => [
  { label: 'Início', href: '/' },
  artigo ? { label: 'Notícias', href: '/noticias/' } : { label: 'Notícias' },
]

export function NewsArchive({ navigate }: { navigate: Navigate }) {
  return <><PageHero eyebrow="Arquivo editorial" title={<>Notícias que ajudam a <span>entender o território.</span></>} description="Resultados, decisões públicas, educação ambiental e os movimentos que transformam a gestão de resíduos sólidos em Mato Grosso do Sul." crumbs={newsCrumbs()} /><section className="section container news-archive"><div className="news-archive-heading"><div><span className="archive-count">{newsByDate.length} artigos publicados</span><h2>Informação para acompanhar.</h2></div><p>Consulte o conteúdo original organizado por data e tema.</p></div><div className="news-archive-grid">{newsByDate.map((item) => <Link to={`/noticias/${item.slug}/`} className="news-archive-card" key={item.slug}><div className="news-archive-image"><img src={item.image} alt="" /><span>{item.category}</span></div><div className="news-archive-copy"><div className="news-card-meta"><CalendarDays size={14} /> {item.date}</div><h3>{item.title}</h3><p>{item.excerpt}</p><span className="text-link">Ler notícia <ArrowRight size={15} /></span></div></Link>)}</div></section></>
}

export function NewsArticle({ path, navigate }: { path: string; navigate: Navigate }) {
  const slug = path.split('/').filter(Boolean).pop() ?? ''
  const item = newsRecords.find((record) => record.slug === slug)
  if (!item) return <ArticleFallback navigate={navigate} />
  const numeros = numericFacts(item.facts)
  // Resumo uma vez (PG-04.2): se o primeiro parágrafo já começa com ele, a linha fina sai.
  const resumoRepetido = item.paragraphs[0]?.startsWith(item.excerpt) ?? false
  return <><NewsHero {...item} excerpt={resumoRepetido ? '' : item.excerpt} crumbs={newsCrumbs(true)} /><section className={`section container news-story${numeros.length ? '' : ' news-story--single'}`}><article className="news-story-main">{item.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}{item.source && <a className="news-source" href={item.source.href} target="_blank" rel="noreferrer"><LinkIcon size={16} /><span><small>Fonte original</small><strong>{item.source.label}</strong></span><ExternalLink size={15} /></a>}{item.links && <div className="news-links"><div className="eyebrow"><span className="eyebrow-line" /> Links citados no artigo</div>{item.links.map((link) => <a key={link.href} href={link.href} target="_blank" rel="noreferrer"><FileText size={15} /> {link.label} <ExternalLink size={14} /></a>)}</div>}<Link to="/noticias/" className="text-link"><ArrowRight size={15} className="back-arrow" /> Voltar para notícias</Link></article>{numeros.length > 0 && <aside className="news-story-aside"><div className="news-aside-label"><Newspaper size={18} /> Em números</div>{numeros.map((fact) => <div className="news-fact" key={fact.label}><strong>{fact.value}</strong><span>{fact.label}</span></div>)}</aside>}</section></>
}

function ArticleFallback({ navigate }: { navigate: Navigate }) {
  return <section className="section container city-empty-page"><div className="not-found-mark"><Newspaper size={24} /></div><div className="eyebrow"><span className="eyebrow-line" /> Notícia em migração</div><h2>Este artigo ainda não foi associado ao conteúdo local.</h2><p>Volte ao arquivo de notícias para consultar as publicações disponíveis.</p><Link to="/noticias/" className="button button-dark">Ver notícias <ArrowRight size={16} /></Link></section>
}
