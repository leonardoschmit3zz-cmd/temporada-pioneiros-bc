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

### Ficha do imóvel · dados disponíveis

| Campo | Valor de trabalho | Evidência ou pendência |
|---|---|---|
| Nome e tipo | Mar Azul · apartamento inteiro para temporada | Anúncio do imóvel. |
| Endereço | Rua Miguel Matte, 130, Pioneiros, Balneário Camboriú, SC, 88331-030, Brasil | Endereço do anúncio e da ficha do edifício no Waze. |
| Capacidade máxima | 4 hóspedes | Limite constante na página e nas regras publicadas. A sugestão anterior de 4 a 5 não entrou em produção. |
| Quartos | 1 | Descrição publicada e fotos do quarto. |
| Banheiros | 1 identificado nas fotos | Quantidade total depende de confirmação para numberOfBathroomsTotal. |
| Comodidades | Cama king, sofá retrátil, cama compacta, cozinha integrada, 1 vaga rotativa por locação | Descrição do anúncio e galeria. |
| Referência no mapa | [Edifício Mar Azul, nº 130](https://www.waze.com/live-map/directions/br/sc/edificio-mar-azul?to=place.ChIJfdMeJvHJ2JQRPnFL4tXwC_c) | O ponto do edifício serve para navegação. As coordenadas exatas da porta com seis casas continuam pendentes. |
| Limpeza | R$ 120 fixos por estadia, uma vez por reserva | Valor definido pelo proprietário. Configurar fees_minor = 12000 no inventário do Mar Azul. |
| ISS e cancelamento | Pendentes | O ISS depende do enquadramento e da base aplicável. O prazo e as condições de cancelamento exigem política aprovada. |

**Descrição sugerida:** Apartamento inteiro para temporada no Edifício Mar Azul, na Barra Norte de Balneário Camboriú, perto da Praia Central e da roda-gigante. Acomoda até quatro hóspedes e tem um quarto com cama king, sala com sofá retrátil e cama compacta, cozinha integrada e uma vaga rotativa por locação. Consulte as datas e as condições da estadia pelo calendário.

Nos arquivos locais da pasta midia, há uma foto da cama com 1.140 × 2.048 px, uma do hall do edifício com 1.280 × 720 px e uma da escada com 1.119 × 2.048 px. A foto da cama atende à largura mínima e é candidata a entrar no manifesto depois de publicada em URL estável. As outras duas representam o acesso ao edifício. A galeria principal ainda precisa de originais do banheiro, da sala e dos demais ambientes.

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

## Fase 2 · Pix estático e confirmação manual

Fluxo especificado para o Mar Azul em três telas. A chave Pix é a chave de telefone em formato E.164 já definida pelo proprietário para a conta PJ da InfinitePay. Configurar a chave, o CNPJ, o nome fantasia efetivo e a cidade antes da implantação. Manter confirmação manual pelo proprietário após conferir o crédito. O fluxo não utiliza gateway, webhook, cartão ou link de pagamento.

### Tela 1 · resumo e pagamento

1. Cotar o período no servidor com a mesma função e versão de inventário do feed. Somar diárias, limpeza fixa e ISS sobre a base aprovada, em centavos. Mostrar o detalhamento e o total em BRL. A versão atual do site seleciona datas e calcula hospedagem. A ligação com a cotação integral faz parte da Fase 2.
2. Gerar no servidor um código de reserva com seis caracteres alfanuméricos, com restrição de unicidade e nova tentativa em colisão. Ao pedir o QR, revalidar a disponibilidade e o valor e criar uma pré-reserva por 30 minutos em transação. Bloquear todas as noites, com saída exclusiva, e impedir duas retenções concorrentes para o mesmo imóvel e noite. Uma repetição do mesmo pedido deve recuperar a pré-reserva existente, sem renovar o prazo automaticamente.
3. Gerar o BR Code no navegador usando os dados devolvidos pelo servidor. Codificar TLV EMV com comprimentos corretos e campos normalizados em ASCII, conforme o [manual do Banco Central](https://www.bcb.gov.br/content/estabilidadefinanceira/pix/Regulamento_Pix/II_ManualdePadroesparaIniciacaodoPix.pdf).

| ID do BR Code | Conteúdo |
|---|---|
| 00 | Indicador de formato `01`. |
| 26.00 | Identificador Pix `br.gov.bcb.pix`. |
| 26.01 | Chave de telefone configurada, com DDI em formato E.164. |
| 52 / 53 | Categoria `0000` e moeda BRL `986`. |
| 54 / 58 | Valor da cotação com duas casas decimais e ponto. País `BR`. |
| 59 / 60 | Nome do recebedor com até 25 caracteres e cidade com até 15, sem acentos. |
| 62.05 | Código da reserva como referência da transação. |
| 63 | CRC-16/CCITT-FALSE sobre o payload até `6304`, seguido de quatro caracteres hexadecimais maiúsculos. |

4. Desenhar o QR com biblioteca JS local e mostrar o mesmo payload como **Pix Copia e Cola**. Acima do QR, mostrar nome do recebedor, CNPJ e total. Se o nome fantasia ainda for o do restaurante, mostrar o nome atual e o CNPJ efetivo. O cliente deve conferir esses dados no app bancário. Atualizar a exibição quando a mudança cadastral estiver refletida no banco.

### Tela 2 · Já paguei meu QR code

Exibir **Já paguei meu QR code** abaixo do QR. O botão abre a tela com código de reserva em destaque e registra, se necessário, que o cliente informou pagamento. Esse registro não altera o status para confirmado e não estende o bloqueio de 30 minutos.

### Tela 3 · envio do comprovante

Exibir **Confirme sua reserva mandando o comprovante via WhatsApp** e o botão **Enviar comprovante de pagamento via WhatsApp**. Usar `https://wa.me/5547984911003` com parâmetro `text` montado por `URLSearchParams` ou `encodeURIComponent`, contendo código da reserva, imóvel, check-in, check-out, número de hóspedes e total. O cliente anexa o comprovante no WhatsApp. Mostrar **A reserva só será confirmada após o proprietário verificar o crédito na conta**.

### Confirmação, expiração e aceite

- Estados mínimos: pré-reservada, confirmada e expirada. Persistir a cotação e o vencimento no servidor. Consultas e novas retenções ignoram estados vencidos e uma tarefa recorrente materializa a expiração. A liberação nunca depende de o cliente deixar a tela aberta.
- O proprietário confere o crédito na conta PJ, valor e referência disponíveis e confirma por ação autenticada. Registrar um identificador bancário único da transação quando disponível e impedir reuso do mesmo crédito. A atualização é idempotente e transacional. Comprovante e clique do visitante são referências, não validação financeira.
- Os 30 minutos são validade da pré-reserva. O QR estático pode continuar pagável depois do prazo. Crédito recebido após expiração exige conciliação manual e não deve recuperar noites já liberadas ou vendidas automaticamente.
- Testar centavos idênticos no feed e no checkout, CRC com vetor do manual, leitura em apps bancários com recebedor e valor corretos, mensagem do WhatsApp no desktop e celular, tentativa concorrente de reservar as mesmas noites, clique sem crédito, expiração, pagamento tardio e confirmação repetida.

Nesta fase não há código de pagamento. Execute `node --test gvr/pricing.test.mjs` para testar a cotação.
