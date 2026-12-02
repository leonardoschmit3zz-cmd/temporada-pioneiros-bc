# Integração do Mar Azul com um parceiro de conectividade

A API desta branch é uma implementação de homologação. Ela não envia dados ao Google, não recebe pagamentos e não modifica o site publicado. O site atual calcula hospedagem e abre uma consulta pelo WhatsApp.

## Contrato interno

Execute com Node.js 22 ou superior e defina GVR_FEED_TOKEN (32 caracteres ou mais), GVR_INVENTORY_FILE (arquivo JSON fora do repositório) e, para mídia, GVR_MEDIA_FILE. Rode `node gvr/server.mjs` atrás de HTTPS. A porta padrão local é 3000. Os endpoints de valores usam o cabeçalho Authorization: Bearer. Não coloque o token na URL ou no código entregue ao navegador.

- GET /api/availability?start=AAAA-MM-DD&end=AAAA-MM-DD: limite final exclusivo. O total de cada dia disponível é o da estadia mínima iniciada naquele dia, com a saída explicitada em check_out. Datas sem inventário, passadas ou cujo mínimo sobrepõe uma noite bloqueada saem como indisponíveis. Preço e saída são nulos nessa situação.
- GET /api/quote?check_in=AAAA-MM-DD&check_out=AAAA-MM-DD: cotação do período real, com saída exclusiva, valores em centavos e versão do inventário. A API e o feed chamam a mesma função. Visar uso dessa cotação no checkout e recomputar a disponibilidade ao iniciar a reserva.
- GET /api/media: lista pelo menos 8 fotos únicas na ordem do manifesto, com URL HTTPS, largura informada de pelo menos 1024 px e texto alternativo. A validação da largura real e da resposta pública de cada URL é uma etapa anterior à publicação do manifesto.

O inventário contém version (string), fees_minor (taxas fixas em centavos por estadia), tax_basis_points (por exemplo, 500 para 5%) e nights (objeto indexado por data). Cada dia contém available, min_nights e rate_minor. No estado atual a regra de teste aplica o imposto à soma da hospedagem e das taxas, arredondando uma vez em centavos. A base tributável, taxas, descontos, política e preço por ocupação precisam ser homologados antes do uso comercial. Atualize o inventário por substituição atômica do arquivo. Não publique um calendário com datas livres presumidas.

O manifesto de mídia é uma lista JSON de objetos com url, width e alt. A ordem do arquivo é a ordem do feed. Fotos da anfitriã, montagens e imagens do entorno não substituem oito fotos do imóvel.

## Bloqueios de produção

1. Escolher o PMS, obter o schema e confirmar se ele incorpora um feed JSON externo ou precisa de um adaptador de escrita na sua API. A rota implementada é o contrato interno, sem conector homologado.
2. Definir inventário autoritativo e como reservas externas bloqueiam as noites. O site atual é estático e tem bloqueios locais no código.
3. Confirmar taxas, política de cancelamento e processador de pagamento. Integrar o checkout à mesma função de cotação, reservar noites com atomicidade, e testar preço final com datas, taxas, impostos e versão idênticos. Enquanto isso, manter o link de consulta existente.
4. Validar coordenadas do pino e contagem de banheiros. Usar a URL canônica existente e publicar o JSON-LD VacationRental com dados reais, fotos elegíveis e ofertas coerentes com o checkout. Adicionar a política de cancelamento e as regras em URL própria e incluir a página no sitemap quando aprovada.
5. Medir desempenho e validar o fluxo em dispositivo móvel depois da integração. Em desenvolvimento, rode `node --test gvr/pricing.test.mjs`.
