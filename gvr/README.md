# Integração do Mar Azul com um parceiro de conectividade

A API desta branch é uma implementação de homologação. Ela não envia dados ao Google, não recebe pagamentos e não modifica o site publicado. O site atual calcula hospedagem e abre uma consulta pelo WhatsApp.

## Contrato interno

Execute com Node.js 22 ou superior e defina GVR_FEED_TOKEN (32 caracteres ou mais), GVR_INVENTORY_FILE (arquivo JSON fora do repositório) e, para mídia, GVR_MEDIA_FILE. Rode `node gvr/server.mjs` atrás de HTTPS. A porta padrão local é 3000. Os endpoints de valores usam o cabeçalho Authorization: Bearer. Não coloque o token na URL ou no código entregue ao navegador.

- GET /api/availability?start=AAAA-MM-DD&end=AAAA-MM-DD: limite final exclusivo. O total de cada dia disponível é o da estadia mínima iniciada naquele dia, com a saída explicitada em check_out. Datas sem inventário, passadas ou cujo mínimo sobrepõe uma noite bloqueada saem como indisponíveis. Preço e saída são nulos nessa situação.
- GET /api/quote?check_in=AAAA-MM-DD&check_out=AAAA-MM-DD: cotação do período real, com saída exclusiva, valores em centavos e versão do inventário. A API e o feed chamam a mesma função. Visar uso dessa cotação no checkout e recomputar a disponibilidade ao iniciar a reserva.
- GET /api/media: lista pelo menos 8 fotos únicas na ordem do manifesto, com URL HTTPS, largura informada de pelo menos 1024 px e texto alternativo. A validação da largura real e da resposta pública de cada URL é uma etapa anterior à publicação do manifesto.

O inventário contém version (string), fees_minor (taxas fixas em centavos por estadia), tax_basis_points (por exemplo, 500 para 5%) e nights (objeto indexado por data). Cada dia contém available, min_nights e rate_minor. No estado atual a regra de teste aplica o imposto à soma da hospedagem e das taxas, arredondando uma vez em centavos. A base tributável, taxas, descontos, política e preço por ocupação precisam ser homologados antes do uso comercial. Atualize o inventário por substituição atômica do arquivo. Não publique um calendário com datas livres presumidas.

O manifesto de mídia é uma lista JSON de objetos com url, width e alt. A ordem do arquivo é a ordem do feed. Fotos da anfitriã, montagens e imagens do entorno não substituem oito fotos do imóvel.

## Fase 1 · Uplisting

A Uplisting é o PMS escolhido. O Bearer continua sendo a autenticação do contrato de origem do Mar Azul. A autenticação para escrever na API da Uplisting será configurada separadamente conforme a operação oficial habilitada. Consulte [documentação da API](https://www.uplisting.io/developer) e [fluxo GVR da Uplisting](https://support.uplisting.io/en/article/introduction-to-google-vacation-rentals-1xxnl8z/).

A documentação confirma sincronização ao Google e operações de calendário. O fluxo GVR publicado aponta para uma página Uplisting com Stripe. TODO: confirmar com a Uplisting se esta conta pode enviar ao Google a URL do checkout próprio com Pix e obter o contrato de ingestão ou o endpoint de escrita e seu schema. O fluxo padrão documentado não demonstra essa possibilidade.

| Campo interno | Dado a sincronizar | Campo Uplisting |
|---|---|---|
| property_id | Imóvel oferecido. Cadastrar relação mar-azul-130 → ID do imóvel no PMS. | TODO: confirmar identificador e posição no contrato. |
| days[].date | Data local no formato AAAA-MM-DD. | TODO: confirmar chave, timezone e limites. |
| days[].available | Indicador de que a estadia mínima a partir da data é cotável. | TODO: confirmar se o PMS recebe restrição de chegada separada do bloqueio de uma noite. |
| days[].min_nights | Número mínimo de noites para a chegada. | TODO: confirmar chave e unidade. |
| days[].check_out | Saída exclusiva para a cotação publicada. | TODO: confirmar se o transporte opera com períodos ou só diárias. |
| days[].price_total | Total em BRL da estadia cotada. O cálculo interno usa total_minor em centavos. | TODO: confirmar esquema para tarifa diária, limpeza e imposto. Não usar o total da estadia como tarifa de uma noite. |
| days[].currency | BRL. | TODO: confirmar se moeda pertence ao preço ou ao imóvel. |
| inventory_version | Versão do inventário usada na cotação. | TODO: confirmar suporte a versão ou controle local de sincronização. |

Validação do adaptador: usar o schema oficial recebido, garantir idempotência e conferir um período normal, um período com tarifas diferentes, um bloqueio e o mínimo de noites. Comparar a cotação enviada no PMS e retornada pelo Google usando os mesmos critérios de chegada, saída e ocupação. O endpoint interno segue sem adaptação fictícia.

### Página, política e indexação

- URL do imóvel: https://dwightannebc.com.br/proposta.html?estilo=litoral.
- A rota /politica-de-cancelamento-e-regras.html tem canônica própria e link na página do imóvel. Configure MAR_AZUL_CANCELLATION_POLICY com o texto aprovado por quem administra o imóvel. Enquanto faltar o texto, a página em homologação indica a pendência e emite noindex. Com o texto preenchido, o build libera a indexação e inclui a política no sitemap. robots.txt permite o rastreamento.
- Antes de commitar o JSON-LD real, obter o endereço postal completo, coordenadas confirmadas em seis casas, capacidade máxima e banheiros, oito URLs aptas e uma oferta reconciliada com o preço visível. O bloco VacationRental deve usar identifier estável mar-azul-130, url canônica, address PostalAddress, geo GeoCoordinates, image e containsPlace Accommodation com occupancy QuantitativeValue, numberOfBathroomsTotal e amenityFeature. Somente incluir offers com priceSpecification, priceCurrency BRL e availability para oferta vigente, verificável e consistente com as datas.
- Submeter a página de homologação ou o HTML final ao [Rich Results Test](https://search.google.com/test/rich-results). Registrar o resultado antes de commitar a marcação real. Medir o mobile no PageSpeed Insights depois de publicar uma versão de homologação acessível e registrar a métrica de carregamento usada para o limite de 2 s. O build local não substitui essas validações.

### Checklist de mídia

Dimensões medidas nos WebP publicados para o imóvel. Nenhuma dessas fotos individuais atende à largura pedida.

| Foto publicada | Largura (px) | ≥ 1.024 px |
|---|---:|---|
| mini-camaPhoto.webp | 712 | abaixo |
| quartoPhoto.webp | 710 | abaixo |
| mini-banheiroPhoto.webp | 720 | abaixo |
| entradaPhoto.webp | 720 | abaixo |
| portaPhoto.webp | 720 | abaixo |
| garagemPhoto.webp | 720 | abaixo |
| fachada-atual.webp | 720 | abaixo |
| sala-integrada.webp | 720 | abaixo |
| sala-e-cozinha.webp | 720 | abaixo |
| sala-janela.webp | 720 | abaixo |
| sala-janela-alternativa.webp | 720 | abaixo |
| vista-noturna-sala.webp | 720 | abaixo |
| vistaPhoto.webp | 720 | abaixo |
| cozinha.webp | 720 | abaixo |
| cooktop.webp | 720 | abaixo |
| forno.webp | 720 | abaixo |
| geladeira.webp | 720 | abaixo |
| tv-sala.webp | 720 | abaixo |

A montagem da anfitriã tem 1.200 px e a foto do deck tem 1.600 px. Elas não entram entre as oito fotos individuais. A imagem 2K exibida no card Quarto é um quadro ampliado de uma fonte de 720 px.

- Solicitar oito originais horizontais com pelo menos 1.024 px, idealmente 1.920 × 1.080 ou melhor. Ordem do manifesto: sala, quarto, banheiro, cozinha, outra vista da sala, outra vista do quarto, entrada da unidade e vista real da janela.
- Publicar em CDN com URLs HTTPS estáveis, sem login, expiração ou marca d’água. Medir largura real após exportação, validar conteúdo e resposta HTTP de cada arquivo, conferir acesso para Googlebot e preencher GVR_MEDIA_FILE na ordem aprovada. A [orientação do Google](https://developers.google.com/hotels/vacation-rentals/dev-guide/onboarding) informa que o Google pode reordenar as imagens.

## Fase 2 · especificação Pix InfinitePay

1. Criar cotação no servidor com inventário versionado. Em centavos, somar diárias, limpeza fixa e ISS sobre a base aprovada. Reusar a mesma função no feed e no checkout, conferir total, moeda, data de entrada e saída. Mostrar a discriminação antes do QR, sem desconto adicional por forma de pagamento.
2. Usar somente API de cobrança Pix dinâmica que devolva o QR para renderização no próprio site e aceite validade de 15 a 30 minutos, inicialmente proposta em 20. Não oferecer cartão nem link de pagamento. A [API pública do Checkout InfinitePay](https://www.infinitepay.io/checkout-documentacao) documenta geração de links, mesmo com seleção Pix. A habilitação do produto compatível com QR no site, sem link, precisa ser confirmada com a InfinitePay antes da implementação.
3. Antes de criar a cobrança, gravar retenção transacional para todas as noites, com restrição de unicidade por imóvel e noite e data de expiração. Persistir ID da reserva, cotação e identificador da cobrança. Exibir QR e status consultado no servidor. Enquanto a cobrança estiver pendente, a retenção bloqueia as noites.
4. Webhook é um aviso. Conferir a autenticação do mecanismo homologado. No Checkout público, o webhook não tem assinatura e a InfinitePay recomenda confirmação ativa por payment_check. Em qualquer produto escolhido, confirmar o status da cobrança no servidor com o provedor usando credenciais próprias. Conferir identificador, valor integral em centavos, BRL, Pix e o estado de compensação definido pelo provedor. Registrar o identificador único da transação e atualizar retenção e reserva na mesma transação do banco. Reentrega ou concorrência não podem criar outra reserva. Callback do navegador ou payload isolado não confirma pagamento.
5. Expirar retenções em tarefa recorrente e na consulta de disponibilidade, reconciliando status com o provedor antes de liberar. Se o provedor estiver indisponível, reconciliar antes de disponibilizar novamente. Pagamento tardio após liberação exige conciliação e tratamento de estorno ou nova disponibilidade, sem retomar noites já vendidas.
6. Se o recebedor continuar sendo o CNPJ do restaurante, exibir antes do QR: “Pagamento recebido por CNPJ {CNPJ confirmado}, nome fantasia {nome fantasia confirmado}”. Usar os dados efetivos cadastrados e conferi-los com o comprovante. Nenhum CNPJ ou nome fictício deve ir para produção.

Nesta fase não há código de pagamento. Execute `node --test gvr/pricing.test.mjs` para testar a cotação.