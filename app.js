/**
 * ============================================================================
 * PORTAL DO LOCADOR PLURIX - APP.JS
 * Lógica do formulário, validações de CNPJ, parser de XML e emissão de protocolo.
 * ============================================================================
 */

// 1. Dicionário de Lojas por Investida (Redes Oficiais Plurix)
const LOJAS_INVESTIDAS = {
  "Boa Supermercados": [
    {
      "id": "BOA-0001",
      "codigo": "0001",
      "nome": "0001 · Hortolândia",
      "endereco": "Rua Marília, 60 – Vila Hortolândia, CEP 13.214-302, Jundiaí – SP",
      "cnpj": "50.948.371/0001-78"
    },
    {
      "id": "BOA-0002",
      "codigo": "0002",
      "nome": "0002 · Retiro",
      "endereco": "Rua Reinaldo Orsi, 50 – Retiro, CEP 13.211-133, Jundiaí – SP",
      "cnpj": "50.948.371/0002-59"
    },
    {
      "id": "BOA-0003",
      "codigo": "0003",
      "nome": "0003 · Imigrantes",
      "endereco": "Av. dos Imigrantes Italianos, 1973 – Ponte São João, CEP 13.218-090, Jundiaí – SP",
      "cnpj": "50.948.371/0004-10"
    },
    {
      "id": "BOA-0004",
      "codigo": "0004",
      "nome": "0004 · Maxi Shopping",
      "endereco": "Av. Antonio Frederico Ozanan, 6000 – Loja 1001A, Vila Rio Branco, CEP 13.215-900, Jundiaí – SP",
      "cnpj": "50.948.371/0005-00"
    },
    {
      "id": "BOA-0005",
      "codigo": "0005",
      "nome": "0005 · Cabreúva",
      "endereco": "Rua Maranhão, 256 – Jacaré, CEP 13.318-000, Cabreúva – SP",
      "cnpj": "50.948.371/0006-82"
    },
    {
      "id": "BOA-0006",
      "codigo": "0006",
      "nome": "0006 · Osmundo",
      "endereco": "Av. Osmundo dos Santos Pellegrini, 1000 – Recanto IV Centenário, CEP 13.211-745, Jundiaí – SP",
      "cnpj": "50.948.371/0007-63"
    },
    {
      "id": "BOA-0008",
      "codigo": "0008",
      "nome": "0008 · Várzea",
      "endereco": "Av. Bertioga, s/n – Vila Tupi, CEP 13.225-000, Várzea Paulista – SP",
      "cnpj": "50.948.371/0009-25"
    },
    {
      "id": "BOA-0009",
      "codigo": "0009",
      "nome": "0009 · Rami",
      "endereco": "Rua Bom Jesus de Pirapora, 2881 – Vila Rami, CEP 13.206-305, Jundiaí – SP",
      "cnpj": "50.948.371/0010-69"
    },
    {
      "id": "BOA-0010",
      "codigo": "0010",
      "nome": "0010 · Morato",
      "endereco": "Rua Demerson Gomes Romano, 386 – Centro, CEP 07.902-000, Francisco Morato – SP",
      "cnpj": "50.948.371/0011-40"
    },
    {
      "id": "BOA-0011",
      "codigo": "0011",
      "nome": "0011 · Vila Liberdade",
      "endereco": "Av. Itatiba, 150 – Vila Liberdade, CEP 13.215-250, Jundiaí – SP",
      "cnpj": "50.948.371/0012-20"
    },
    {
      "id": "BOA-0012",
      "codigo": "0012",
      "nome": "0012 · Sorocaba",
      "endereco": "Rua Coronel Nogueira Padilha, 2112 – Vila Hortência, CEP 18.020-003, Sorocaba – SP",
      "cnpj": "50.948.371/0013-01"
    },
    {
      "id": "BOA-0013",
      "codigo": "0013",
      "nome": "0013 · Centro",
      "endereco": "Rua Lázaro Rubens Moreira da Silva, 192 – Parque da Represa, CEP 13.214-552, Jundiaí – SP",
      "cnpj": "50.948.371/0014-92"
    },
    {
      "id": "BOA-0014",
      "codigo": "0014",
      "nome": "0014 · Vila Arens",
      "endereco": "Avenida Doutor Olavo Guimarães, 253 – Vila Arens I, CEP 13.201-760, Jundiaí – SP",
      "cnpj": "50.948.371/0015-73"
    },
    {
      "id": "BOA-0015",
      "codigo": "0015",
      "nome": "0015 · Dom Jundiaí",
      "endereco": "Rua do Retiro, 925 – Vila Virgínia, CEP 13.209-000, Jundiaí – SP",
      "cnpj": "50.948.371/0016-54"
    },
    {
      "id": "BOA-0016",
      "codigo": "0016",
      "nome": "0016 · Campo Limpo",
      "endereco": "Av. Alfrield Krupp, 600, CEP 13.230-060, Campo Limpo Paulista – SP",
      "cnpj": "50.948.371/0017-35"
    },
    {
      "id": "BOA-0017",
      "codigo": "0017",
      "nome": "0017 · Eloy",
      "endereco": "Av. Benedicto Castilho de Andrade, 1300, CEP 13.212-070, Jundiaí – SP",
      "cnpj": "50.948.371/0018-16"
    },
    {
      "id": "BOA-0019",
      "codigo": "0019",
      "nome": "0019 · Samuel Martins",
      "endereco": "Avenida Quatorze de Dezembro, 2333 – Vila Mafalda, CEP 13.206-105, Jundiaí – SP",
      "cnpj": "50.948.371/0020-30"
    },
    {
      "id": "BOA-0021",
      "codigo": "0021",
      "nome": "0021 · Parque Centenário",
      "endereco": "Rodovia Vereador Geraldo Dias, s/n, Km 70,5 – Parque Centenário, CEP 13.214-788, Jundiaí – SP",
      "cnpj": "50.948.371/0022-00"
    },
    {
      "id": "BOA-0022",
      "codigo": "0022",
      "nome": "0022 · Valinhos",
      "endereco": "Rua 13 de Maio, nº 1008 – Vila Olívio, CEP 13.276-020, Valinhos – SP",
      "cnpj": "50.948.371/0023-83"
    },
    {
      "id": "BOA-0023",
      "codigo": "0023",
      "nome": "0023 · Paulínia",
      "endereco": "Avenida Caldas Carvalho, CEP 13.145-005, Paulínia – SP",
      "cnpj": "50.948.371/0024-64"
    },
    {
      "id": "BOA-0024",
      "codigo": "0024",
      "nome": "0024 · Dom Sorocaba",
      "endereco": "Avenida Antonio Carlos Comitre, nº 245 – Parque Campolim, CEP 18.047-620, Sorocaba – SP",
      "cnpj": "50.948.371/0025-45"
    },
    {
      "id": "BOA-0025",
      "codigo": "0025",
      "nome": "0025 · Votorantim",
      "endereco": "Avenida Antonio Castanharo, nº 705 – Parque Jataí, CEP 18.117-330, Votorantim – SP",
      "cnpj": "50.948.371/0026-26"
    },
    {
      "id": "BOA-0026",
      "codigo": "0026",
      "nome": "0026 · Dom Orosimbo",
      "endereco": "Avenida Orosimbo Maia, nº 2223 – Cambuí, CEP 13.024-035, Campinas – SP",
      "cnpj": "50.948.371/0027-07"
    },
    {
      "id": "BOA-0027",
      "codigo": "0027",
      "nome": "0027 · Pedreira",
      "endereco": "Avenida Papa João XXIII, CEP 13.923-006, Pedreira – SP",
      "cnpj": "50.948.371/0028-98"
    },
    {
      "id": "BOA-0029",
      "codigo": "0029",
      "nome": "0029 · Jundiaí Shopping",
      "endereco": "Avenida Nove de Julho, nº 3333 – Anhangabaú, CEP 13.208-056, Jundiaí – SP",
      "cnpj": "50.948.371/0030-02"
    },
    {
      "id": "BOA-0018",
      "codigo": "0018",
      "nome": "0018 · CD Boa Novo / Galpões Jundiaí (Loja 18)",
      "endereco": "Av. Odila Chaves Rodrigues, 1200 Galpões 3,4,5",
      "cnpj": "50.948.371/0019-05"
    },
    {
      "id": "BOA-0028",
      "codigo": "0028",
      "nome": "0028 · Galpão Distrito Industrial Jundiaí (Loja 28)",
      "endereco": "Av. Eng. João Fernandes Gimenes Molina, 12",
      "cnpj": "50.948.371/0029-79"
    },
    {
      "id": "BOA-0020",
      "codigo": "0020",
      "nome": "0020 · BOA",
      "endereco": "AVENIDA ARTERIAL SUL",
      "cnpj": "50.948.371/0021-11"
    },
    {
      "id": "BOA-0030",
      "codigo": "0030",
      "nome": "0030 · LOJA - PLURIX",
      "endereco": "Alameda dos Jurupis",
      "cnpj": "50.948.371/0031-93"
    },
    {
      "id": "BOA-0031",
      "codigo": "0031",
      "nome": "0031 · 31 - DOMJASMIM",
      "endereco": "RUA JASMIM",
      "cnpj": "50.948.371/0032-74"
    },
    {
      "id": "BOA-OUTRO",
      "codigo": "",
      "nome": "Outro Imóvel / Terreno",
      "endereco": "Informe o endereço nas observações",
      "cnpj": ""
    }
  ],
  "Amigão": [
    {
      "id": "AMG-0001",
      "codigo": "0001",
      "nome": "0001 · Brasil",
      "endereco": "Av. Brasil, 4724 - Zona 4, CEP: 87015-280, Maringá - PR",
      "cnpj": "11.517.841/0022-11"
    },
    {
      "id": "AMG-0002",
      "codigo": "0002",
      "nome": "0002 · Amigão - Palmeiras",
      "endereco": "Av. das Palmeiras, 356 - Parque das Palmeiras, CEP: 87023-280, Maringá - PR",
      "cnpj": "11.517.841/0017-54"
    },
    {
      "id": "AMG-0004",
      "codigo": "0004",
      "nome": "0004 · Amigão - Paranavai",
      "endereco": "Av. Pernambuco, 999 - Centro, CEP: 87705-000, Paranavaí - PR",
      "cnpj": "11.517.841/0006-00"
    },
    {
      "id": "AMG-0005",
      "codigo": "0005",
      "nome": "0005 · Dourados",
      "endereco": "Rua Major Capile, 4025 - Vila Maxwell, CEP: 79830-030, Dourados - MS",
      "cnpj": "11.517.841/0034-55"
    },
    {
      "id": "AMG-0006",
      "codigo": "0006",
      "nome": "0006 · Cerro Azul",
      "endereco": "Av. Cerro Azul, 979 - Zona 02, CEP: 87010-000, Maringá - PR",
      "cnpj": "11.517.841/0016-73"
    },
    {
      "id": "AMG-0007",
      "codigo": "0007",
      "nome": "0007 · Jandaia do Sul",
      "endereco": "Rua Marechal Cândido Rondon, 744 - Centro, CEP: 86900-000, Jandaia do Sul - PR",
      "cnpj": "11.517.841/0027-26"
    },
    {
      "id": "AMG-0008",
      "codigo": "0008",
      "nome": "0008 · Paranavai II",
      "endereco": "Rua Manoel Ribas, 2444 - Centro, CEP: 87704-000, Paranavaí - PR",
      "cnpj": "11.517.841/0007-82"
    },
    {
      "id": "AMG-0009",
      "codigo": "0009",
      "nome": "0009 · Amigão - Morangueira",
      "endereco": "Av. Morangueira, 1505 - Vila Morangueira, CEP: 87033-070, Maringá - PR",
      "cnpj": "11.517.841/0011-69"
    },
    {
      "id": "AMG-0011",
      "codigo": "0011",
      "nome": "0011 · Amigão - Tamandaré",
      "endereco": "Av. Tamandaré, 903 - Centro, CEP: 87013-210, Maringá - PR",
      "cnpj": "11.517.841/0010-88"
    },
    {
      "id": "AMG-0013",
      "codigo": "0013",
      "nome": "0013 · Cianorte - Edson Lima",
      "endereco": "Av. Edson Lima Souto, 40 - Zona 02, CEP: 87200-000, Cianorte - PR",
      "cnpj": "11.517.841/0004-30"
    },
    {
      "id": "AMG-0018",
      "codigo": "0018",
      "nome": "0018 · Londrina I",
      "endereco": "Av. Maringá, 830 - Jardim Quebec, CEP: 86060-000, Londrina - PR",
      "cnpj": "11.517.841/0030-21"
    },
    {
      "id": "AMG-0019",
      "codigo": "0019",
      "nome": "0019 · Londrina II",
      "endereco": "Av. Tiradentes, 1241 - Centro, CEP: 86070-520, Londrina - PR",
      "cnpj": "11.517.841/0033-74"
    },
    {
      "id": "AMG-0022",
      "codigo": "0022",
      "nome": "0022 · Amigão - Brasil Rocha Pombo",
      "endereco": "Av. Brasil, 2821 - Zona 01, CEP: 87013-030, Maringá - PR",
      "cnpj": "11.517.841/0015-92"
    },
    {
      "id": "AMG-0024",
      "codigo": "0024",
      "nome": "0024 · Arapongas",
      "endereco": "Rua Dançarino Rosado, 556 - Parque Veneza, CEP: 86701-660, Arapongas - PR",
      "cnpj": "11.517.841/0037-06"
    },
    {
      "id": "AMG-0025",
      "codigo": "0025",
      "nome": "0025 · Toledo",
      "endereco": "Av. Maripá, 5267 - Centro, CEP: 85901-000, Toledo - PR",
      "cnpj": "11.517.841/0038-89"
    },
    {
      "id": "AMG-0027",
      "codigo": "0027",
      "nome": "0027 · Birigui Saudade",
      "endereco": "Rua Saudade, 1004 - Centro, CEP: 16200-275, Birigui - SP",
      "cnpj": "11.517.841/0043-46"
    },
    {
      "id": "AMG-0030",
      "codigo": "0030",
      "nome": "0030 · Cornelio II",
      "endereco": "Rua Benjamin Constant, 669 - Centro, CEP: 86300-000, Cornélio Procópio - PR",
      "cnpj": "11.517.841/0044-27"
    },
    {
      "id": "AMG-0031",
      "codigo": "0031",
      "nome": "0031 · Fernandópolis",
      "endereco": "Av. Lietrio Grecco, 600 Sala 60 - Vila São Fernando, CEP: 15608-060, Fernandópolis - SP",
      "cnpj": "11.517.841/0045-08"
    },
    {
      "id": "AMG-0032",
      "codigo": "0032",
      "nome": "0032 · Gastão",
      "endereco": "Av. Arquiteto Nildo Ribeiro Rocha, 343 - Jardim Ipanema, CEP: 87053-330, Maringá - PR",
      "cnpj": "11.517.841/0048-50"
    },
    {
      "id": "AMG-0033",
      "codigo": "0033",
      "nome": "0033 · Bandeirantes",
      "endereco": "Av. Bandeirantes, 1597 - Centro, CEP: 86360-000, Bandeirantes - PR",
      "cnpj": "11.517.841/0050-75"
    },
    {
      "id": "AMG-0034",
      "codigo": "0034",
      "nome": "0034 · Amigão - Rolândia",
      "endereco": "Av. Presidente Getúlio Vargas, 1614 - Centro, CEP: 86600-099, Rolândia - PR",
      "cnpj": "11.517.841/0064-70"
    },
    {
      "id": "AMG-0035",
      "codigo": "0035",
      "nome": "0035 · Cianorte III",
      "endereco": "Av. Pará, 437 - Novo Centro, CEP: 87200-079, Cianorte - PR",
      "cnpj": "11.517.841/0065-51"
    },
    {
      "id": "AMG-0036",
      "codigo": "0036",
      "nome": "0036 · Paicandu",
      "endereco": "Av. Ivaí, 2084 - Lote 166 REM1, CEP: 87140-000, Paiçandu - PR",
      "cnpj": "11.517.841/0067-13"
    },
    {
      "id": "AMG-0037",
      "codigo": "0037",
      "nome": "0037 · Umuarama II",
      "endereco": "Av. Manaus, 2595 - Zona I, CEP: 87501-060, Umuarama - PR",
      "cnpj": "11.517.841/0066-32"
    },
    {
      "id": "AMG-0038",
      "codigo": "0038",
      "nome": "0038 · Amigão - Guaiapo",
      "endereco": "Av. Guaiapó, 1881 - Bom Jardim, CEP: 87047-731, Maringá - PR",
      "cnpj": "11.517.841/0070-19"
    },
    {
      "id": "AMG-0039",
      "codigo": "0039",
      "nome": "0039 · Ourinhos",
      "endereco": "Rua Cardoso Ribeiro, 970 - Ourinhos Plaza Shopping - Centro, CEP: 19912-120, Ourinhos - SP",
      "cnpj": "11.517.841/0068-02"
    },
    {
      "id": "AMG-0041",
      "codigo": "0041",
      "nome": "0041 · Lins - Olavo Bilac",
      "endereco": "Rua Olavo Bilac, 62 - Centro, CEP: 16400-075, Lins - SP",
      "cnpj": "11.517.841/0051-56"
    },
    {
      "id": "AMG-0042",
      "codigo": "0042",
      "nome": "0042 · Lins Floriano",
      "endereco": "Rua Paulo Aparecido Giraldi, 02 - Centro, CEP: 16400-046, Lins - SP",
      "cnpj": "11.517.841/0052-37"
    },
    {
      "id": "AMG-0043",
      "codigo": "0043",
      "nome": "0043 · Assis",
      "endereco": "Av. Walter Antônio Fontana - Vila Cláudia, CEP: 19815-340, Assis - SP",
      "cnpj": "11.517.841/0056-60"
    },
    {
      "id": "AMG-0044",
      "codigo": "0044",
      "nome": "0044 · Birigui Miragaia",
      "endereco": "Av. Euclides Miragaia, 1836 - Jardim Pérola, CEP: 16200-270, Birigui - SP",
      "cnpj": "11.517.841/0057-41"
    },
    {
      "id": "AMG-0045",
      "codigo": "0045",
      "nome": "0045 · Aracatuba",
      "endereco": "Av. Waldemar Alves, 1646 B - Jardim Brasil, CEP: 16074-000, Araçatuba - SP",
      "cnpj": "11.517.841/0059-03"
    },
    {
      "id": "AMG-0046",
      "codigo": "0046",
      "nome": "0046 · Promissao",
      "endereco": "Rua Sassaichi Masaki, 663, CEP: 16370-000, Promissão - SP",
      "cnpj": "11.517.841/0060-47"
    },
    {
      "id": "AMG-0047",
      "codigo": "0047",
      "nome": "0047 · Lins Junqueira",
      "endereco": "Av. São Paulo, 441 - Vila Guararapes, CEP: 16403-020, Lins - SP",
      "cnpj": "11.517.841/0054-07"
    },
    {
      "id": "AMG-0048",
      "codigo": "0048",
      "nome": "0048 · Silvares",
      "endereco": "Rua Silvares, 103 - Patrimônio Silvares, CEP: 16201-013, Birigui - SP",
      "cnpj": "11.517.841/0058-22"
    },
    {
      "id": "AMG-0049",
      "codigo": "0049",
      "nome": "0049 · Noroeste",
      "endereco": "Av. Noroeste, 500 - Centro, CEP: 16370-000, Promissão - SP",
      "cnpj": "11.517.841/0061-28"
    },
    {
      "id": "AMG-0050",
      "codigo": "0050",
      "nome": "0050 · Marília",
      "endereco": "Av. João Ramalho, 634 - Parque São Jorge, CEP: 17520-240, Marília - SP",
      "cnpj": "11.517.841/0062-09"
    },
    {
      "id": "AMG-0052",
      "codigo": "0052",
      "nome": "0052 · Tuiuti",
      "endereco": "Av. Tuiuti, 1672 - Vila Morangueira, CEP: 87040-360, Maringá - PR",
      "cnpj": "11.517.841/0019-16"
    },
    {
      "id": "AMG-0054",
      "codigo": "0054",
      "nome": "0054 · Sarandi",
      "endereco": "Rua Guaiapó, 483 - Centro, CEP: 87111-120, Sarandi - PR",
      "cnpj": "11.517.841/0026-45"
    },
    {
      "id": "AMG-0055",
      "codigo": "0055",
      "nome": "0055 · Mandaguari",
      "endereco": "Rua Manoel Antunes Pereira - Centro, CEP: 86975-000, Mandaguari - PR",
      "cnpj": "11.517.841/0028-07"
    },
    {
      "id": "AMG-0056",
      "codigo": "0056",
      "nome": "0056 · Apucarana",
      "endereco": "Av. Curitiba, 2256-A - Centro, CEP: 86800-000, Apucarana - PR",
      "cnpj": "11.517.841/0003-59"
    },
    {
      "id": "AMG-0057",
      "codigo": "0057",
      "nome": "0057 · Brasil III",
      "endereco": "Av. Brasil, 7225 - Zona 05, CEP: 87010-465, Maringá - PR",
      "cnpj": "11.517.841/0008-63"
    },
    {
      "id": "AMG-0058",
      "codigo": "0058",
      "nome": "0058 · Amigão - Alvorada",
      "endereco": "Av. Lucílio de Held, 1477 - Jardim Alvorada, CEP: 87033-230, Maringá - PR",
      "cnpj": "11.517.841/0029-98"
    },
    {
      "id": "AMG-0059",
      "codigo": "0059",
      "nome": "0059 · Amigão - Ney Braga",
      "endereco": "Av. Alziro Zarur, 1575 - Conjunto Residencial Ney Braga, CEP: 87083-130, Maringá - PR",
      "cnpj": "11.517.841/0023-00"
    },
    {
      "id": "AMG-0060",
      "codigo": "0060",
      "nome": "0060 · Cornelio I",
      "endereco": "Rua Paraíba, 433 - Centro, CEP: 86300-000, Cornélio Procópio - PR",
      "cnpj": "11.517.841/0002-78"
    },
    {
      "id": "AMG-0062",
      "codigo": "0062",
      "nome": "0062 · Mandacarú",
      "endereco": "Av. Mandacaru, 277 - Jardim Maravilha, CEP: 87080-000, Maringá - PR",
      "cnpj": "11.517.841/0018-35"
    },
    {
      "id": "AMG-0063",
      "codigo": "0063",
      "nome": "0063 · Bento Munhoz",
      "endereco": "Av. Pedro Taques, 294 - Zona Industrial, CEP: 87030-000, Maringá - PR",
      "cnpj": "11.517.841/0012-40"
    },
    {
      "id": "AMG-0064",
      "codigo": "0064",
      "nome": "0064 · Marialva",
      "endereco": "Rua Cypriano Parpinelli, 1070 - Centro, CEP: 86990-000, Marialva - PR",
      "cnpj": "11.517.841/0024-83"
    },
    {
      "id": "AMG-0065",
      "codigo": "0065",
      "nome": "0065 · Umuarama I",
      "endereco": "Av. Paraná, 5885 - Zona 03, CEP: 87502-000, Umuarama - PR",
      "cnpj": "11.517.841/0035-36"
    },
    {
      "id": "AMG-0066",
      "codigo": "0066",
      "nome": "0066 · Amigão - Catedral",
      "endereco": "Rua Amazonas, 3638 - Centro, CEP: 15500-004, Votuporanga - SP",
      "cnpj": "11.517.841/0071-08"
    },
    {
      "id": "AMG-0067",
      "codigo": "0067",
      "nome": "0067 · Votuporanga - Pozzobon",
      "endereco": "Av. Emilio Arroyo Hernandes, 2749 - Pozzobon, CEP: 15503-027, Votuporanga - SP",
      "cnpj": "11.517.841/0072-80"
    },
    {
      "id": "AMG-0068",
      "codigo": "0068",
      "nome": "0068 · Amigão - Penápolis",
      "endereco": "Rua Augusto Pereira de Morais, 472 - Jardim Penápolis, CEP: 16303-040, Penápolis - SP",
      "cnpj": "11.517.841/0074-42"
    },
    {
      "id": "AMG-0069",
      "codigo": "0069",
      "nome": "0069 · Três Lagoas",
      "endereco": "Av. Jamil Jorge Salomão, 3807 - Portal das Araras, CEP: 79644-900, Três Lagoas - MS",
      "cnpj": "11.517.841/0075-23"
    },
    {
      "id": "AMG-0070",
      "codigo": "0070",
      "nome": "0070 · São José do Rio Preto",
      "endereco": "Av. Antonio Antunes Junior, 5700 - Jardim Planalto, CEP: 15046-670, São José do Rio Preto - SP",
      "cnpj": "11.517.841/0076-04"
    },
    {
      "id": "AMG-0073",
      "codigo": "0073",
      "nome": "0073 · Londrina Zona Norte",
      "endereco": "Av. da Liberdade, 55 - Carnascialli, CEP: 86077-080, Londrina - PR",
      "cnpj": "11.517.841/0083-33"
    },
    {
      "id": "AMG-0074",
      "codigo": "0074",
      "nome": "0074 · Prudente",
      "endereco": "Av. Joaquim Constantino, 1896 - Vila Formosa, CEP: 19050-220, Presidente Prudente - SP",
      "cnpj": "11.517.841/0084-14"
    },
    {
      "id": "AMG-0075",
      "codigo": "0075",
      "nome": "0075 · Sjrp Mirassolandia",
      "endereco": "Av. Alfredo Teodoro, 2001 - Jardim das Oliveiras, CEP: 15047-000, São José do Rio Preto - SP",
      "cnpj": "11.517.841/0085-03"
    },
    {
      "id": "AMG-0076",
      "codigo": "0076",
      "nome": "0076 · Espanha",
      "endereco": "Rua Espanha, 399 - Bom Jardim, CEP: 15084-080, São José do Rio Preto - SP",
      "cnpj": "11.517.841/0086-86"
    },
    {
      "id": "AMG-0077",
      "codigo": "0077",
      "nome": "0077 · Galeazzi",
      "endereco": "Av. Danilo Galeazzi, 2001 - Jardim Suzana, CEP: 15050-423, São José do Rio Preto - SP",
      "cnpj": "11.517.841/0087-67"
    },
    {
      "id": "AMG-0078",
      "codigo": "0078",
      "nome": "0078 · Mirandópolis",
      "endereco": "Av. São Paulo, 731 - Centro, CEP: 16800-000, Mirandópolis - SP",
      "cnpj": "11.517.841/0089-29"
    },
    {
      "id": "AMG-0079",
      "codigo": "0079",
      "nome": "0079 · Tupã",
      "endereco": "Av. Lélio Pizza, 1450 - Vila Tupã Mirim, CEP: 17603-060, Tupã - SP",
      "cnpj": "11.517.841/0090-62"
    },
    {
      "id": "AMG-0080",
      "codigo": "0080",
      "nome": "0080 · Cambé",
      "endereco": "Av. Brasil, 963 - Centro, CEP: 86181-010, Cambé - PR",
      "cnpj": "11.517.841/0091-43"
    },
    {
      "id": "AMG-0082",
      "codigo": "0082",
      "nome": "0082 · Foz Do Iguacu",
      "endereco": "Rua Água Marinha, 1259 - Porto Meira, CEP: 85854-240, Foz do Iguaçu - PR",
      "cnpj": "11.517.841/0094-96"
    },
    {
      "id": "AMG-0083",
      "codigo": "0083",
      "nome": "0083 · Andradina",
      "endereco": "Av. Rodrigues Alves, 695 - Centro, CEP: 16900-005, Andradina - SP",
      "cnpj": "11.517.841/0095-77"
    },
    {
      "id": "AMG-0084",
      "codigo": "0084",
      "nome": "0084 · Navirai",
      "endereco": "Av. Dourados, 1104 - Centro, CEP: 79950-000, Naviraí - MS",
      "cnpj": "11.517.841/0096-58"
    },
    {
      "id": "AMG-0085",
      "codigo": "0085",
      "nome": "0085 · Nova Mandacaru",
      "endereco": "Av. Mandacaru - Parque das Laranjeiras, CEP: 87083-240, Maringá - PR",
      "cnpj": "11.517.841/0098-10"
    },
    {
      "id": "AMG-0087",
      "codigo": "0087",
      "nome": "0087 · José Bonifácio",
      "endereco": "Av. Joaquim Moreira da Silva, 2850 - São José, CEP: 15200-000, José Bonifácio - SP",
      "cnpj": "11.517.841/0100-79"
    },
    {
      "id": "AMG-0090",
      "codigo": "0090",
      "nome": "0090 · Cruzeiro do Oeste",
      "endereco": "Rua Professora Odete Oberg, 74, CEP: 87400-000, Cruzeiro do Oeste - PR",
      "cnpj": "11.517.841/0104-00"
    },
    {
      "id": "AMG-0091",
      "codigo": "0091",
      "nome": "0091 · Nova Russia",
      "endereco": "Av. Ernesto Viléla, 1461 - Nova Rússia, CEP: 84070-000, Ponta Grossa - PR",
      "cnpj": "11.517.841/0105-83"
    },
    {
      "id": "AMG-0092",
      "codigo": "0092",
      "nome": "0092 · Uvaranas",
      "endereco": "Av. General Carlos Cavalcanti, 4149 - Uvaranas, CEP: 84030-000, Ponta Grossa - PR",
      "cnpj": "11.517.841/0106-64"
    },
    {
      "id": "AMG-0093",
      "codigo": "0093",
      "nome": "0093 · Ponta Grossa Centro",
      "endereco": "Av. General Carlos Cavalcanti, 22 - Uvaranas, CEP: 84025-000, Ponta Grossa - PR",
      "cnpj": "11.517.841/0107-45"
    },
    {
      "id": "AMG-0094",
      "codigo": "0094",
      "nome": "0094 · Ponta Grossa Orfas",
      "endereco": "Rua Balduíno Taques, 2100 - Órfãs, CEP: 84015-255, Ponta Grossa - PR",
      "cnpj": "11.517.841/0108-26"
    },
    {
      "id": "AMG-0095",
      "codigo": "0095",
      "nome": "0095 · Pirai Centro",
      "endereco": "Rua Prefeito Gumercindo Sguario, 138 - Centro, CEP: 84240-042, Piraí do Sul - PR",
      "cnpj": "11.517.841/0109-07"
    },
    {
      "id": "AMG-0096",
      "codigo": "0096",
      "nome": "0096 · União da Vitória I",
      "endereco": "Av Bento Munhoz Da Rocha Neto, 866, Centro, Uniao da Vitória - PR, CEP: 84600-000",
      "cnpj": "11.517.841/0113-93"
    },
    {
      "id": "AMG-0097",
      "codigo": "0097",
      "nome": "0097 · União da Vitória II",
      "endereco": "R. Prudente de Morais, 516 - Centro",
      "cnpj": "11.517.841/0112-02"
    },
    {
      "id": "AMG-0098",
      "codigo": "0098",
      "nome": "0098 · Sao Cristovao",
      "endereco": "Rua Luiza Maria Waldraff, 18 - Bento Munhoz da Rocha, União da Vitória - PR, CEP:84600-000",
      "cnpj": "11.517.841/0114-74"
    },
    {
      "id": "AMG-0099",
      "codigo": "0099",
      "nome": "0099 · São Mateus do Sul",
      "endereco": "Rua Tenente Max Wolff Filho, 1387 - Centro, São Mateus do Sul - PR",
      "cnpj": "11.517.841/0115-55"
    },
    {
      "id": "AMG-0003",
      "codigo": "0003",
      "nome": "0003 · CD Paiçandu (Loja 03 CD Paiçandu)",
      "endereco": "Av. Ivaí, 752, Paiçandu - PR",
      "cnpj": "11.517.841/0049-31"
    },
    {
      "id": "AMG-0745",
      "codigo": "0745",
      "nome": "0745 · CD Penápolis (Loja CD Penápolis)",
      "endereco": "Rod. SP-425 Km 283, Penápolis - SP",
      "cnpj": "11.517.841/0080-90"
    },
    {
      "id": "AMG-Matriz",
      "codigo": "Matriz",
      "nome": "Matriz / Adm Maringá (Acordos)",
      "endereco": "Av. Carlos Correia Borges, 1188",
      "cnpj": "11.517.841/0039-60"
    },
    {
      "id": "AMG-RF-MTZ",
      "codigo": "RF-MTZ",
      "nome": "Matriz CSD / T.I. Hardware (RF)",
      "endereco": "Av. Carlos Correia Borges, 1188",
      "cnpj": "11.517.841/0001-97"
    },
    {
      "id": "AMG-0100",
      "codigo": "0100",
      "nome": "0100 · CSD Indústria / EBC (Loja EBC)",
      "endereco": "Rod. PR-317, Parque Industrial, Maringá - PR",
      "cnpj": "11.517.841/0079-57"
    },
    {
      "id": "AMG-—",
      "codigo": "—",
      "nome": "— · CD Jandaia BR-376 (RF)",
      "endereco": "Rod. Melo Peixoto BR-376 Km 4,5 (RF)",
      "cnpj": "11.517.841/0021-30"
    },
    {
      "id": "AMG-0023",
      "codigo": "0023",
      "nome": "0023 · Stock Toledo (RF / Cadastro)",
      "endereco": "Encerrada em 2024-12-01 em gestao_lojas_loja",
      "cnpj": "11.517.841/0069-85"
    },
    {
      "id": "AMG-—",
      "codigo": "—",
      "nome": "— · Depósito Lins R. Aroeira (RF)",
      "endereco": "Rua Aroeira, 32, Jd. Pinheiro (RF)",
      "cnpj": "11.517.841/0063-90"
    },
    {
      "id": "AMG-—",
      "codigo": "—",
      "nome": "— · CD Paiçandu Filial 0073-61 (RF)",
      "endereco": "Av. Ivaí, 752 (RF)",
      "cnpj": "11.517.841/0073-61"
    },
    {
      "id": "AMG-—",
      "codigo": "—",
      "nome": "— · Armazém Geral Maringá (RF)",
      "endereco": "Rua Pioneira Maria Cavalcante Ruy, 619 (RF)",
      "cnpj": "11.517.841/0088-48"
    },
    {
      "id": "AMG-0761",
      "codigo": "0761",
      "nome": "0761 · CD Import SC Araquari (RF / Cadastro)",
      "endereco": "Rod. BR-280, 5065",
      "cnpj": "11.517.841/0093-05"
    },
    {
      "id": "AMG-—",
      "codigo": "—",
      "nome": "— · Depósito / Atacado Penápolis 0101-50 (RF)",
      "endereco": "Av. João Rimoli Neto, 1320 (RF)",
      "cnpj": "11.517.841/0101-50"
    },
    {
      "id": "AMG-—",
      "codigo": "—",
      "nome": "— · Depósito Penápolis 0103-11 (RF)",
      "endereco": "Rod. SP-425 Km 283 (RF)",
      "cnpj": "11.517.841/0103-11"
    },
    {
      "id": "AMG-0014",
      "codigo": "0014",
      "nome": "0014 · MANDACARÚ",
      "endereco": "AV. MANDACARÚ, 2824 - JARDIM BRASILMARINGÁ - PR - 87083-240",
      "cnpj": "11.517.841/0014-01"
    },
    {
      "id": "AMG-0086",
      "codigo": "0086",
      "nome": "0086 · CONVENIENCIA",
      "endereco": "MARINGA - PR",
      "cnpj": "11.517.841/0099-09"
    },
    {
      "id": "AMG-OUTRO",
      "codigo": "",
      "nome": "Outro Imóvel / Terreno",
      "endereco": "Informe o endereço nas observações",
      "cnpj": ""
    }
  ],
  "Avenida": [
    {
      "id": "AVE-0002",
      "codigo": "0002",
      "nome": "0002 · Loja 0002 - Assis",
      "endereco": "Av. David Passarinho, 381, Tres Porteiras, CEP: 19807-155, Assis - SP",
      "cnpj": "44.358.067/0003-30"
    },
    {
      "id": "AVE-0003",
      "codigo": "0003",
      "nome": "0003 · Loja 0003 - Assis",
      "endereco": "Rua J. V. da Cunha e Silva, 751, Centro, CEP: 19800-140, Assis - SP",
      "cnpj": "44.358.067/0004-10"
    },
    {
      "id": "AVE-0004",
      "codigo": "0004",
      "nome": "0004 · Loja 0004 - Assis",
      "endereco": "Rua J. Nogueira Marmontel, 241, Centro, CEP: 19814-360, Assis - SP",
      "cnpj": "44.358.067/0005-00"
    },
    {
      "id": "AVE-0007",
      "codigo": "0007",
      "nome": "0007 · Loja 0007 - Maracaí",
      "endereco": "Rua São Paulo, 189, Centro, CEP: 19840-000, Maracaí - SP",
      "cnpj": "44.358.067/0010-69"
    },
    {
      "id": "AVE-0008",
      "codigo": "0008",
      "nome": "0008 · Loja 0008 - Echaporã",
      "endereco": "Av. Brasil, 309, Centro, CEP: 19830-000, Echaporã - SP",
      "cnpj": "44.358.067/0013-01"
    },
    {
      "id": "AVE-0009",
      "codigo": "0009",
      "nome": "0009 · Loja 0009 - Cândido Mota",
      "endereco": "Rua São Caetano, 299, Jardim Alvorada, CEP: 19883-030, Cândido Mota - SP",
      "cnpj": "44.358.067/0012-20"
    },
    {
      "id": "AVE-0010",
      "codigo": "0010",
      "nome": "0010 · Loja 0010 - Paraguaçu Paulista",
      "endereco": "Av. Brasil, 951, Vila Affine, CEP: 19703-016, Presidente Prudente - SP",
      "cnpj": "44.358.067/0014-92"
    },
    {
      "id": "AVE-0011",
      "codigo": "0011",
      "nome": "0011 · Loja 0011 - Cândido Mota",
      "endereco": "Rua Félix Jabur, 309, Centro, CEP: 19880-043, Cândido Mota - SP",
      "cnpj": "44.358.067/0015-73"
    },
    {
      "id": "AVE-0012",
      "codigo": "0012",
      "nome": "0012 · Loja 0012 - Rancharia",
      "endereco": "Av. Pedro de Toledo, 1347, Vila Righethi, CEP: 19600-000, Rancharia - SP",
      "cnpj": "44.358.067/0016-54"
    },
    {
      "id": "AVE-0013",
      "codigo": "0013",
      "nome": "0013 · Loja 0013 - Assis",
      "endereco": "Av. Glória, 303, Vila Glória, CEP: 19806-095, Assis - SP",
      "cnpj": "44.358.067/0036-06"
    },
    {
      "id": "AVE-0014",
      "codigo": "0014",
      "nome": "0014 · Loja 0014 - Ourinhos",
      "endereco": "Av. Duque de Caxias, 304, Centro, CEP: 19911-800, Ourinhos - SP",
      "cnpj": "44.358.067/0019-05"
    },
    {
      "id": "AVE-0018",
      "codigo": "0018",
      "nome": "0018 · Loja 0018 - Presidente Prudente",
      "endereco": "Av. Cel. José Soares Marcondes, 2555, Vila Roberto, CEP: 19013-050, Presidente Prudente - SP",
      "cnpj": "44.358.067/0023-83"
    },
    {
      "id": "AVE-0020",
      "codigo": "0020",
      "nome": "0020 · Loja 0020 - Assis",
      "endereco": "Av. Dom Antônio, 1600, Vila Tênis Clube, CEP: 19806-173, Assis - SP",
      "cnpj": "44.358.067/0024-64"
    },
    {
      "id": "AVE-0021",
      "codigo": "0021",
      "nome": "0021 · Loja 0021 - Tupã",
      "endereco": "Av. Tabajaras, 1675, Centro, CEP: 17604-020, Tupã - SP",
      "cnpj": "44.358.067/0035-17"
    },
    {
      "id": "AVE-0023",
      "codigo": "0023",
      "nome": "0023 · Loja 0023 - Lins",
      "endereco": "Rua Floriano Peixoto, 2074, Centro, CEP: 16400-101, Lins - SP",
      "cnpj": "44.358.067/0027-07"
    },
    {
      "id": "AVE-0025",
      "codigo": "0025",
      "nome": "0025 · Loja 0025 - Ourinhos",
      "endereco": "Av. Domingos Carmelingo Caló, 1975, Loteamento Domingos Garcia, CEP: 19905-136, Ourinhos - SP",
      "cnpj": "44.358.067/0028-98"
    },
    {
      "id": "AVE-0026",
      "codigo": "0026",
      "nome": "0026 · Loja 0026 - Santa Cruz do Rio Pardo",
      "endereco": "Rua Catarina Etzuco Umazu, 731, Centro, CEP: 18900-083, Santa Cruz do Rio Pardo - SP",
      "cnpj": "44.358.067/0030-02"
    },
    {
      "id": "AVE-0027",
      "codigo": "0027",
      "nome": "0027 · Loja 0027 - Ourinhos",
      "endereco": "Rua Pedro Alexandre, 383, Vila Gomes, CEP: 19915-491, Ourinhos - SP",
      "cnpj": "44.358.067/0032-74"
    },
    {
      "id": "AVE-0028",
      "codigo": "0028",
      "nome": "0028 · Loja 0028 - Lins",
      "endereco": "Rua Emilce Junqueira Ferreira Villela, 101, Parque Empresarial Rolande A. Pereira, CEP: 16402-019, Lins - SP",
      "cnpj": "44.358.067/0038-60"
    },
    {
      "id": "AVE-0029",
      "codigo": "0029",
      "nome": "0029 · Loja 0029 - Presidente Prudente",
      "endereco": "Rua Alvino Gomes Teixeira, 2600, Vila Furquim, CEP: 19030-440, Presidente Prudente - SP",
      "cnpj": "44.358.067/0039-40"
    },
    {
      "id": "AVE-0030",
      "codigo": "0030",
      "nome": "0030 · Loja 0030 - Palmital",
      "endereco": "Av. Anchieta, 405, Centro, CEP: 19970-054, Palmital - SP",
      "cnpj": "44.358.067/0040-84"
    },
    {
      "id": "AVE-0031",
      "codigo": "0031",
      "nome": "0031 · Loja 0031 - Presidente Epitácio",
      "endereco": "Av. Presidente Vargas, 23-65, Centro, CEP: 19470-000, Presidente Epitácio - SP",
      "cnpj": "44.358.067/0043-27"
    },
    {
      "id": "AVE-0032",
      "codigo": "0032",
      "nome": "0032 · Loja 0032 - Pirapózinho",
      "endereco": "Rua José Martinez Padovan, 2470, Jardim São Pedro, CEP: 19200-000, Pirapozinho - SP",
      "cnpj": "44.358.067/0041-65"
    },
    {
      "id": "AVE-0033",
      "codigo": "0033",
      "nome": "0033 · Loja 0033 - Tarumã",
      "endereco": "Av. das Araras, 240, Vila das Árvores, CEP: 19820-000, Tarumã - SP",
      "cnpj": "44.358.067/0042-46"
    },
    {
      "id": "AVE-0034",
      "codigo": "0034",
      "nome": "0034 · Loja 0034 - Lençóis Paulista",
      "endereco": "Av. Nove de Julho, 588, Centro, CEP: 18682-000, Lençóis Paulista - SP",
      "cnpj": "44.358.067/0048-31"
    },
    {
      "id": "AVE-0035",
      "codigo": "0035",
      "nome": "0035 · Loja 0035 - Lençóis Paulista",
      "endereco": "Av. Brasil, 650, Centro, CEP: 18681-060, Lençóis Paulista - SP",
      "cnpj": "44.358.067/0049-12"
    },
    {
      "id": "AVE-0036",
      "codigo": "0036",
      "nome": "0036 · Loja 0036 - Lençóis Paulista",
      "endereco": "Rua Luiz Biral, 200, Núcleo Habitacional Luís Zillo, CEP: 18685-340, Lençóis Paulista - SP",
      "cnpj": "44.358.067/0050-56"
    },
    {
      "id": "AVE-0037",
      "codigo": "0037",
      "nome": "0037 · Loja 0037 - Piratininga",
      "endereco": "Rua dos Andradas, 4-A/5, Centro, CEP: 17490-068, Piratininga - SP",
      "cnpj": "44.358.067/0052-18"
    },
    {
      "id": "AVE-0038",
      "codigo": "0038",
      "nome": "0038 · Loja 0038 - Martinópolis",
      "endereco": "Rua Raimundo Rossi, 790, Centro, CEP: 19500-000, Martinópolis - SP",
      "cnpj": "44.358.067/0044-08"
    },
    {
      "id": "AVE-0039",
      "codigo": "0039",
      "nome": "0039 · Loja 0039 - Garça",
      "endereco": "Rua Santo Antônio, 365, José Ribeiro, CEP: 17404-506, Garça - SP",
      "cnpj": "44.358.067/0045-99"
    },
    {
      "id": "AVE-0040",
      "codigo": "0040",
      "nome": "0040 · Loja 0040 - Ibitinga",
      "endereco": "Av. Engenheiro Ivanil Francischini, 13115, Jardim América, CEP: 14945-060, Ibitinga - SP",
      "cnpj": "44.358.067/0046-70"
    },
    {
      "id": "AVE-0041",
      "codigo": "0041",
      "nome": "0041 · Loja 0041 - Presidente Venceslau",
      "endereco": "Av. Tiradentes, 700, Centro, CEP: 19400-097, Presidente Venceslau - SP",
      "cnpj": "44.358.067/0047-50"
    },
    {
      "id": "AVE-0042",
      "codigo": "0042",
      "nome": "0042 · Loja 0042 - Troyano São Francisco",
      "endereco": "Av. Presidente Roosevelt, 1715, São Francisco, CEP: 17904-014, Dracena - SP",
      "cnpj": "44.358.067/0053-07"
    },
    {
      "id": "AVE-0043",
      "codigo": "0043",
      "nome": "0043 · Loja 0043 - Troyano Loja 2",
      "endereco": "Av. José Bonifácio, 1806, Centro, CEP: 17900-013, Dracena - SP",
      "cnpj": "44.358.067/0054-80"
    },
    {
      "id": "AVE-0044",
      "codigo": "0044",
      "nome": "0044 · Loja 0044 - Troyano Loja 3",
      "endereco": "Av. Rui Barbosa, 497, Centro, CEP: 17900-249, Dracena - SP",
      "cnpj": "44.358.067/0055-60"
    },
    {
      "id": "AVE-0045",
      "codigo": "0045",
      "nome": "0045 · Loja 0045 - Troyano Junqueira",
      "endereco": "Rua Rui Barbosa, 1080, Vila Santo Antônio, CEP: 17890-000, Junqueirópolis - SP",
      "cnpj": "44.358.067/0056-41"
    },
    {
      "id": "AVE-0047",
      "codigo": "0047",
      "nome": "0047 · Loja 0047 - Troyano Tupi",
      "endereco": "Av. Nove de Julho, 1414, Vila Camargo, CEP: 17930-000, Tupi Paulista - SP",
      "cnpj": "44.358.067/0059-94"
    },
    {
      "id": "AVE-0048",
      "codigo": "0048",
      "nome": "0048 · Loja 0048 - Ourinhos - La Villa",
      "endereco": "Rua do Expedicionário, 1315, Jardim Matilde, CEP: 19901-630, Ourinhos - SP",
      "cnpj": "44.358.067/0060-28"
    },
    {
      "id": "AVE-0051",
      "codigo": "0051",
      "nome": "0051 · Loja 0051 - Osvaldo Cruz",
      "endereco": "Alameda Vasco Pigozzi, 100 - Centro",
      "cnpj": "44.358.067/0061-09"
    },
    {
      "id": "AVE-0052",
      "codigo": "0052",
      "nome": "0052 · 52",
      "endereco": "AV. WALTER ANTÔNIO FONTANA - VILA CLAUDIAASSIS - SP - 19815-340",
      "cnpj": "44.358.067/0063-70"
    },
    {
      "id": "AVE-MTZ",
      "codigo": "MTZ",
      "nome": "MTZ · Loja CD / Matriz Assis",
      "endereco": "R. Governador Garcez, 381, Assis - SP",
      "cnpj": "44.358.067/0001-78"
    },
    {
      "id": "AVE-0060 / 0400",
      "codigo": "0060 / 0400",
      "nome": "0060 / 0400 · CD 1 / CD 2 Cândido Mota",
      "endereco": "Sítio Filomena, s/n, Água do Miranda, Cândido Mota - SP",
      "cnpj": "44.358.067/0037-89"
    },
    {
      "id": "AVE-0204",
      "codigo": "0204",
      "nome": "0204 · Santa Catarina CD (Lençóis Paulista)",
      "endereco": "R. Cândido Alvim de Paula, 291, Jd. Ubirama (RF por endereço)",
      "cnpj": "44.358.067/0051-37"
    },
    {
      "id": "AVE-0403",
      "codigo": "0403",
      "nome": "0403 · Supermercados Avenida CD 2 90 (Penápolis)",
      "endereco": "Rod. Assis Chateaubriand, s/n, Penápolis - SP (RF por endereço)",
      "cnpj": "44.358.067/0062-90"
    },
    {
      "id": "AVE-0046",
      "codigo": "0046",
      "nome": "0046 · TROYANO MAIS",
      "endereco": "R. MESSIAS FERREIRA DA PALMA, 417 - CENTRO, DRACENA - SP, 17900-000",
      "cnpj": "44.358.067/0058-03"
    },
    {
      "id": "AVE-OUTRO",
      "codigo": "",
      "nome": "Outro Imóvel / Terreno",
      "endereco": "Informe o endereço nas observações",
      "cnpj": ""
    }
  ],
  "Paraná": [
    {
      "id": "PRN-0001",
      "codigo": "0001",
      "nome": "0001 · Matriz",
      "endereco": "Rua Miguel Luiz Pereira, 1536, CEP: 87305-135, Campo Mourão - PR",
      "cnpj": "76.260.017/0001-40"
    },
    {
      "id": "PRN-0002",
      "codigo": "0002",
      "nome": "0002 · Supermercados - Ivaiporã",
      "endereco": "Av. Brasil, 740, CEP: 86870-000, Ivaiporã - PR",
      "cnpj": "76.260.017/0002-20"
    },
    {
      "id": "PRN-0003",
      "codigo": "0003",
      "nome": "0003 · Máx",
      "endereco": "Av. Irmãos Pereira, 1500, CEP: 87300-010, Campo Mourão - PR",
      "cnpj": "76.260.017/0003-01"
    },
    {
      "id": "PRN-0005",
      "codigo": "0005",
      "nome": "0005 · Família",
      "endereco": "Rod. BR-158 Avelino Piacentini, 90, CEP: 87309-145, Campo Mourão - PR",
      "cnpj": "76.260.017/0005-73"
    },
    {
      "id": "PRN-0006",
      "codigo": "0006",
      "nome": "0006 · Atacadista - Ivaiporã",
      "endereco": "Av. Ladislau Gil Fernandez, 2020, CEP: 86870-000, Ivaiporã - PR",
      "cnpj": "76.260.017/0006-54"
    },
    {
      "id": "PRN-0008",
      "codigo": "0008",
      "nome": "0008 · Goioerê",
      "endereco": "Av. 19 de Agosto, 1270, CEP: 87360-000, Goioerê - PR",
      "cnpj": "76.260.017/0008-16"
    },
    {
      "id": "PRN-0009",
      "codigo": "0009",
      "nome": "0009 · Pitanga I",
      "endereco": "Rua XV de Novembro, 211, CEP: 85200-000, Pitanga - PR",
      "cnpj": "76.260.017/0009-05"
    },
    {
      "id": "PRN-0010",
      "codigo": "0010",
      "nome": "0010 · Campo Mourão",
      "endereco": "Av. Presidente Kennedy, 2026, CEP: 87306-000, Campo Mourão - PR",
      "cnpj": "76.260.017/0010-30"
    },
    {
      "id": "PRN-0011",
      "codigo": "0011",
      "nome": "0011 · Assis",
      "endereco": "Rua Sete de Setembro, 701, CEP: 85935-000, Assis Chateaubriand - PR",
      "cnpj": "76.260.017/0011-11"
    },
    {
      "id": "PRN-0012",
      "codigo": "0012",
      "nome": "0012 · Manoel Ribas",
      "endereco": "Rua Duque de Caxias, 81, CEP: 85260-000, Manoel Ribas - PR",
      "cnpj": "76.260.017/0012-00"
    },
    {
      "id": "PRN-0013",
      "codigo": "0013",
      "nome": "0013 · Ivaipora Catedral",
      "endereco": "Rua Santa Catarina, 880 A, CEP: 86870-000, Ivaiporã - PR",
      "cnpj": "76.260.017/0013-83"
    },
    {
      "id": "PRN-0014",
      "codigo": "0014",
      "nome": "0014 · Ubiratã",
      "endereco": "Av. Yolanda Loureiro De Carvalho, 1069, Centro, CEP: 85440-000, Ubiratã - PR",
      "cnpj": "76.260.017/0014-64"
    },
    {
      "id": "PRN-0015",
      "codigo": "0015",
      "nome": "0015 · Pinhao",
      "endereco": "Av Trifon Hanycz, 68. Centro - Pinhão - PR CEP: 85170-082",
      "cnpj": "76.260.017/0015-45"
    },
    {
      "id": "PRN-0016",
      "codigo": "0016",
      "nome": "0016 · Entre Rios",
      "endereco": "Michael Moor, 1445. Sala Comercial 4. Entre Rios Guarapuava - PR CEP: 85139-400",
      "cnpj": "76.260.017/0016-26"
    },
    {
      "id": "PRN-0017",
      "codigo": "0017",
      "nome": "0017 · Francisco Delle",
      "endereco": "R. Francisco Delle, 30 - Pinhão, PR",
      "cnpj": "76.260.017/0017-07"
    },
    {
      "id": "PRN-0018",
      "codigo": "0018",
      "nome": "0018 · Pitanga II",
      "endereco": "Av Presidente Getúlio Vargas, 920. Sala Comercial 1. Pitanguinha CEP: 85201-504",
      "cnpj": "76.260.017/0018-98"
    },
    {
      "id": "PRN-0004",
      "codigo": "0004",
      "nome": "0004 · C.D. Paraná I (Campo Mourão)",
      "endereco": "R. Via do Trabalhador, 437, Campo Mourão - PR",
      "cnpj": "76.260.017/0004-92"
    },
    {
      "id": "PRN-0019",
      "codigo": "0019",
      "nome": "0019 · C.D. Paraná II (Campo Mourão)",
      "endereco": "R. Cacanjure, 883, Jd. Pio XII, Campo Mourão - PR (RF)",
      "cnpj": "76.260.017/0019-79"
    },
    {
      "id": "PRN-0007",
      "codigo": "0007",
      "nome": "0007 · NAO INFO",
      "endereco": "NAO INFO - PR",
      "cnpj": "76.260.017/0007-35"
    },
    {
      "id": "PRN-OUTRO",
      "codigo": "",
      "nome": "Outro Imóvel / Terreno",
      "endereco": "Informe o endereço nas observações",
      "cnpj": ""
    }
  ]
};

// Estado da Aplicação (1 cartão por nota)
const INVESTIDAS_LISTA = [
  { nome: 'Boa Supermercados', label: 'Boa Supermercados', img: 'assets/boa.png' },
  { nome: 'Amigão', label: 'Amigão', img: 'assets/amigao.png' },
  { nome: 'Avenida', label: 'Avenida', img: 'assets/avenida.png' },
  { nome: 'Paraná', label: 'Paraná', img: 'assets/parana.png' }
];
const ESPACOS_LISTA = [
  { val: 'Loja Integral', label: 'Loja Integral (Prédio Inteiro)', icon: 'home' },
  { val: 'Estacionamento', label: 'Estacionamento', icon: 'car' },
  { val: 'Doca / Logística', label: 'Doca / Pátio de Carga', icon: 'truck' },
  { val: 'Galeria Comercial / Box', label: 'Galeria / Box', icon: 'layers' },
  { val: 'Outro', label: 'Outro Espaço', icon: 'more-horizontal' }
];
let nextNotaUid = 1;
const appState = {
  notas: []
};

// ============================================================================
// VALIDAÇÕES E MÁSCARAS
// ============================================================================

/**
 * Validação Matemática Oficial de CNPJ
 */
function validarCNPJ(cnpj) {
  cnpj = cnpj.replace(/[^\d]+/g, '');
  if (cnpj.length !== 14) return false;

  // Elimina sequências conhecidas inválidas
  if (/^(\d)\1{13}$/.test(cnpj)) return false;

  let tamanho = cnpj.length - 2;
  let numeros = cnpj.substring(0, tamanho);
  let digitos = cnpj.substring(tamanho);
  let soma = 0;
  let pos = tamanho - 7;

  for (let i = tamanho; i >= 1; i--) {
    soma += parseInt(numeros.charAt(tamanho - i), 10) * pos--;
    if (pos < 2) pos = 9;
  }

  let resultado = soma % 11 < 2 ? 0 : 11 - (soma % 11);
  if (resultado !== parseInt(digitos.charAt(0), 10)) return false;

  tamanho = tamanho + 1;
  numeros = cnpj.substring(0, tamanho);
  soma = 0;
  pos = tamanho - 7;

  for (let i = tamanho; i >= 1; i--) {
    soma += parseInt(numeros.charAt(tamanho - i), 10) * pos--;
    if (pos < 2) pos = 9;
  }

  resultado = soma % 11 < 2 ? 0 : 11 - (soma % 11);
  if (resultado !== parseInt(digitos.charAt(1), 10)) return false;

  return true;
}

/**
 * Validação Matemática Oficial de CPF
 */
function validarCPF(cpf) {
  cpf = cpf.replace(/[^\d]+/g, '');
  if (cpf.length !== 11) return false;
  if (/^(\d)\1{10}$/.test(cpf)) return false;

  let soma = 0;
  for (let i = 0; i < 9; i++) {
    soma += parseInt(cpf.charAt(i), 10) * (10 - i);
  }
  let resto = (soma * 10) % 11;
  if (resto === 10 || resto === 11) resto = 0;
  if (resto !== parseInt(cpf.charAt(9), 10)) return false;

  soma = 0;
  for (let i = 0; i < 10; i++) {
    soma += parseInt(cpf.charAt(i), 10) * (11 - i);
  }
  resto = (soma * 10) % 11;
  if (resto === 10 || resto === 11) resto = 0;
  return resto === parseInt(cpf.charAt(10), 10);
}

function validarCpfOuCnpj(doc) {
  const clean = String(doc || '').replace(/\D/g, '');
  if (clean.length === 11) return validarCPF(clean);
  if (clean.length === 14) return validarCNPJ(clean);
  return false;
}

/**
 * Aplica máscara dinâmica de CPF (até 11 dígitos) ou CNPJ (12 a 14 dígitos)
 */
function mascaraCpfOuCnpj(val) {
  const digits = val.replace(/\D/g, '').slice(0, 14);
  if (digits.length <= 11) {
    return digits
      .replace(/^(\d{3})(\d)/, '$1.$2')
      .replace(/^(\d{3})\.(\d{3})(\d)/, '$1.$2.$3')
      .replace(/\.(\d{3})(\d)/, '.$1-$2');
  }
  return digits
    .replace(/^(\d{2})(\d)/, '$1.$2')
    .replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3')
    .replace(/\.(\d{3})(\d)/, '.$1/$2')
    .replace(/(\d{4})(\d)/, '$1-$2');
}

function mascaraCNPJ(val) {
  return mascaraCpfOuCnpj(val);
}

/**
 * Aplica máscara de Telefone
 */
function mascaraTelefone(val) {
  val = val.replace(/\D/g, '').slice(0, 11);
  if (val.length > 10) {
    return val.replace(/^(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
  }
  return val.replace(/^(\d{2})(\d{4})(\d{0,4})/, '($1) $2-$3');
}

// ============================================================================
// PARSER DE XML DE NOTA FISCAL (NFS-e e NF-e)
// ============================================================================

/**
 * Faz a leitura do XML no navegador e extrai informações chave da nota de locação
 */
function parseNotaFiscalXML(xmlContent) {
  try {
    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(xmlContent, 'text/xml');

    // Verifica erro de parse
    const parserError = xmlDoc.querySelector('parsererror');
    if (parserError) {
      console.warn('Erro ao interpretar estrutura XML:', parserError.textContent);
      return null;
    }

    // Helper para buscar texto em múltiplas tags possíveis
    const findText = (selectors) => {
      for (const sel of selectors) {
        const el = xmlDoc.querySelector(sel);
        if (el && el.textContent.trim()) {
          return el.textContent.trim();
        }
      }
      return null;
    };

    // 1. Número da Nota (NFS-e, NF-e, CT-e)
    const numero = findText([
      'nNFSe', 'Numero', 'nNF', 'nCT', 'numeroNfse', 'numNf', 'infNfse > Numero', 'nDPS', 'identificacaoNfse > numero'
    ]) || 'Não identificado';

    // 2. Data de Emissão / Competência
    const dataEmissaoRaw = findText([
      'DataEmissao', 'dhEmi', 'dEmi', 'dataEmissaoNfse', 'Competencia'
    ]);
    let dataEmissao = 'Não identificada';
    let mesCompetencia = '';

    if (dataEmissaoRaw) {
      const d = new Date(dataEmissaoRaw);
      if (!isNaN(d.getTime())) {
        dataEmissao = d.toLocaleDateString('pt-BR');
        mesCompetencia = `${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`;
      } else {
        dataEmissao = dataEmissaoRaw.split('T')[0];
      }
    }

    // 3. Valor dos Serviços / Valor Total da Locação
    const valorBrutoStr = findText([
      'ValorServicos', 'vServ', 'vNF', 'vTPrest', 'vProd', 'valorServico', 'ValorTotal', 'valTotal'
    ]);
    let valorBruto = 0;
    if (valorBrutoStr) {
      valorBruto = parseFloat(valorBrutoStr.replace(',', '.'));
      if (isNaN(valorBruto)) valorBruto = 0;
    }

    // 4. Valor Líquido
    const valorLiquidoStr = findText([
      'ValorLiquidoNfse', 'vLiq', 'vRec', 'valorLiquido'
    ]);
    let valorLiquido = valorBruto;
    if (valorLiquidoStr) {
      const v = parseFloat(valorLiquidoStr.replace(',', '.'));
      if (!isNaN(v) && v > 0) valorLiquido = v;
    }
    if (!valorBruto && valorLiquido > 0) valorBruto = valorLiquido;

    // 5. Deduções / Retenções
    const retencoes = Math.max(0, valorBruto - valorLiquido);

    // 6. CNPJ do Prestador (Locador)
    const cnpjPrestador = findText([
      'PrestadorServico > IdentificacaoPrestador > CpfCnpj > Cnpj',
      'emit > CNPJ',
      'prestador > cnpj',
      'CpfCnpj > Cnpj'
    ]);

    // 7. Chave ou Código de Verificação
    const chaveOuCodigo = findText([
      'CodigoVerificacao', 'chNFe', 'chCTe', 'codigoAutenticidade', 'ChaveAcesso'
    ]) || xmlDoc.querySelector('infNFSe')?.getAttribute('Id') || '';

    // 8. Razão Social do Prestador
    const razaoPrestador = findText([
      'PrestadorServico > RazaoSocial',
      'emit > xNome',
      'prestador > razaoSocial'
    ]) || '';

    return {
      numero,
      dataEmissao,
      mesCompetencia,
      valorBruto,
      valorLiquido,
      retencoes,
      cnpjPrestador,
      razaoPrestador,
      chaveOuCodigo
    };
  } catch (err) {
    console.error('Falha ao processar arquivo XML:', err);
    return null;
  }
}

// ============================================================================
// INICIALIZAÇÃO DA INTERFACE & EVENT LISTENERS
// ============================================================================

document.addEventListener('DOMContentLoaded', () => {
  if (window.lucide) {
    window.lucide.createIcons();
  }

  const cnpjInput = document.getElementById('inputCnpj');
  const razaoInput = document.getElementById('inputRazaoSocial');
  const telInput = document.getElementById('inputTelefone');
  const emailInput = document.getElementById('inputEmail');
  const nomeContatoInput = document.getElementById('inputNomeContato');
  const inputCompetencia = document.getElementById('inputCompetencia');
  const notasContainer = document.getElementById('notasCardsContainer');
  const btnAddNota = document.getElementById('btnAddNota');
  const formLocador = document.getElementById('formLocador');
  const successScreen = document.getElementById('successScreen');
  const portalFormCard = document.getElementById('portalFormCard');

  if (inputCompetencia) {
    const hoje = new Date();
    inputCompetencia.value = `${hoje.getFullYear()}-${String(hoje.getMonth() + 1).padStart(2, '0')}`;
  }

  cnpjInput.addEventListener('input', (e) => {
    e.target.value = mascaraCpfOuCnpj(e.target.value);
    const clean = e.target.value.replace(/\D/g, '');
    if (clean.length === 11 || clean.length === 14) {
      const ok = validarCpfOuCnpj(clean);
      cnpjInput.classList.toggle('is-valid', ok);
      cnpjInput.classList.toggle('is-invalid', !ok);
    } else {
      cnpjInput.classList.remove('is-valid', 'is-invalid');
    }
  });

  telInput.addEventListener('input', (e) => {
    e.target.value = mascaraTelefone(e.target.value);
  });

  function criarNotaEstado(templateNota) {
    return {
      uid: nextNotaUid++,
      investida: templateNota ? templateNota.investida : INVESTIDAS_LISTA[0].nome,
      unidadeLoja: templateNota ? templateNota.unidadeLoja : '',
      espacos: ['Loja Integral'],
      codigoContrato: '',
      observacoes: '',
      arquivos: [],
      xmlParsedInfo: null
    };
  }

  function atualizarResumoXmlNota(nota) {
    const xmlFiles = nota.arquivos.filter((a) => a.type === 'xml' && a.parsedData);
    if (xmlFiles.length === 0) {
      nota.xmlParsedInfo = null;
      return;
    }
    const numeros = [];
    let somaBruto = 0;
    let somaLiquido = 0;
    let somaRetencoes = 0;
    let primeiraEmissao = '';
    let primeiraChave = '';

    xmlFiles.forEach((f) => {
      const d = f.parsedData;
      if (d.numero && d.numero !== 'Não identificado' && !numeros.includes(d.numero)) {
        numeros.push(d.numero);
      }
      somaBruto += Number(d.valorBruto || 0);
      somaLiquido += Number(d.valorLiquido || 0);
      somaRetencoes += Number(d.retencoes || 0);
      if (!primeiraEmissao && d.dataEmissao) primeiraEmissao = d.dataEmissao;
      if (!primeiraChave && d.chaveOuCodigo) primeiraChave = d.chaveOuCodigo;
    });

    nota.xmlParsedInfo = {
      numero: numeros.length ? numeros.join(', ') : 'Não identificado',
      dataEmissao: primeiraEmissao,
      valorBruto: somaBruto,
      valorLiquido: somaLiquido,
      retencoes: somaRetencoes,
      chaveOuCodigo: primeiraChave
    };
  }

  function processarArquivosNota(nota, files) {
    const validFiles = Array.from(files).filter((f) => {
      const ext = f.name.split('.').pop().toLowerCase();
      return ext === 'xml' || ext === 'pdf';
    });

    if (validFiles.length === 0) {
      alert('Por favor, envie apenas arquivos no formato .XML ou .PDF.');
      return;
    }

    let temXml = nota.arquivos.some((a) => a.type === 'xml');
    let temPdf = nota.arquivos.some((a) => a.type === 'pdf');
    const aceitos = [];
    let bloqueadoPorLimite = false;

    validFiles.forEach((file) => {
      const ext = file.name.split('.').pop().toLowerCase();
      if (nota.arquivos.some((a) => a.file.name === file.name && a.file.size === file.size)) return;
      if (ext === 'xml') {
        if (temXml) { bloqueadoPorLimite = true; return; }
        temXml = true;
        aceitos.push(file);
      } else {
        if (temPdf) { bloqueadoPorLimite = true; return; }
        temPdf = true;
        aceitos.push(file);
      }
    });

    if (bloqueadoPorLimite) {
      alert('Cada cartão aceita apenas 1 XML e 1 PDF da mesma nota.\n\nPara enviar outras notas fiscais, clique em "Adicionar outra nota fiscal" abaixo.');
    }

    if (aceitos.length === 0) return;

    let pendentes = aceitos.length;
    const concluir = () => {
      pendentes--;
      if (pendentes <= 0) {
        atualizarResumoXmlNota(nota);
        renderizarNotas();
      }
    };

    aceitos.forEach((file) => {
      const ext = file.name.split('.').pop().toLowerCase();
      const outroComMesmoArquivo = appState.notas.find(
        (n) => n.uid !== nota.uid && n.arquivos.some((a) => a.file.name === file.name && a.file.size === file.size)
      );
      if (outroComMesmoArquivo) {
        const idxOutro = appState.notas.indexOf(outroComMesmoArquivo) + 1;
        alert(`O arquivo "${file.name}" já foi anexado na Nota Fiscal #${idxOutro}. Não é permitido enviar a mesma nota em duplicidade.`);
        concluir();
        return;
      }

      if (ext === 'xml') {
        const reader = new FileReader();
        reader.onload = (e) => {
          const parsed = parseNotaFiscalXML(e.target.result);
          const outroMesmaNf = appState.notas.find((n) => {
            if (n.uid === nota.uid || !n.xmlParsedInfo) return false;
            if (parsed.chaveOuCodigo && n.xmlParsedInfo.chaveOuCodigo && parsed.chaveOuCodigo === n.xmlParsedInfo.chaveOuCodigo) {
              return true;
            }
            return parsed.numero && parsed.numero !== 'Não identificado'
              && n.xmlParsedInfo.numero === parsed.numero
              && Number(parsed.valorLiquido || 0) === Number(n.xmlParsedInfo.valorLiquido || 0);
          });
          if (outroMesmaNf) {
            const idxOutro = appState.notas.indexOf(outroMesmaNf) + 1;
            alert(`Esta nota fiscal (NF ${parsed.numero}) já foi anexada na Nota Fiscal #${idxOutro}. Não é permitido enviar a mesma nota duas vezes.`);
            concluir();
            return;
          }
          nota.arquivos.push({ file, type: 'xml', parsedData: parsed });
          concluir();
        };
        reader.onerror = () => concluir();
        reader.readAsText(file);
      } else {
        nota.arquivos.push({ file, type: 'pdf', parsedData: null });
        concluir();
      }
    });
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatarMoeda(v) {
    return Number(v || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  }

  function renderizarNotas() {
    notasContainer.innerHTML = '';

    appState.notas.forEach((nota, idx) => {
      const card = document.createElement('div');
      card.className = 'nota-card';
      card.dataset.uid = String(nota.uid);

      const resumoParts = [];
      if (nota.xmlParsedInfo && nota.xmlParsedInfo.numero !== 'Não identificado') {
        resumoParts.push(`NF ${nota.xmlParsedInfo.numero}`);
      }
      if (nota.xmlParsedInfo && nota.xmlParsedInfo.valorLiquido > 0) {
        resumoParts.push(formatarMoeda(nota.xmlParsedInfo.valorLiquido));
      } else if (nota.arquivos.length > 0) {
        resumoParts.push(`${nota.arquivos.length} arquivo(s)`);
      }

      const lojas = LOJAS_INVESTIDAS[nota.investida] || [];

      card.innerHTML = `
        <div class="nota-card-head">
          <div class="nota-card-title">
            <span>Nota Fiscal #${idx + 1}</span>
            ${resumoParts.length ? `<span class="nota-card-resumo">${escapeHtml(resumoParts.join(' · '))}</span>` : ''}
          </div>
          ${appState.notas.length > 1 ? `<button type="button" class="btn-remove-nota" data-action="remove-nota">Remover</button>` : ''}
        </div>

        <div class="form-group" style="margin-bottom:16px;">
          <label class="form-label">
            <span>Rede / Investida Destinatária <span class="required">*</span></span>
          </label>
          <div class="investidas-grid">
            ${INVESTIDAS_LISTA.map((inv) => `
              <label class="investida-card ${nota.investida === inv.nome ? 'selected' : ''}" data-investida="${escapeHtml(inv.nome)}">
                <input type="radio" name="investida_${nota.uid}" value="${escapeHtml(inv.nome)}" ${nota.investida === inv.nome ? 'checked' : ''}>
                <div class="investida-logo-box">
                  <img src="${inv.img}" alt="${escapeHtml(inv.label)}" class="investida-logo-img">
                </div>
                <span class="investida-name">${escapeHtml(inv.label)}</span>
              </label>
            `).join('')}
          </div>
        </div>

        <div class="form-grid" style="margin-bottom:16px;">
          <div class="form-group col-span-2">
            <label class="form-label">
              <span>Unidade / Loja / CD <span class="required">*</span></span>
            </label>
            <div class="loja-picker" data-uid="${nota.uid}">
              <button type="button" class="loja-picker-btn ${nota.unidadeLoja ? '' : 'placeholder'}" aria-expanded="false">
                <span class="loja-picker-label">${escapeHtml(nota.unidadeLojaLabel || nota.unidadeLoja || 'Selecione a Unidade / Loja')}</span>
                <i data-lucide="chevron-down" style="width:16px; height:16px; flex-shrink:0; color:var(--text-muted);"></i>
              </button>
              <div class="loja-picker-menu">
                <input type="text" class="loja-picker-search" placeholder="Buscar loja, rua, bairro, cidade ou CD...">
                <div class="loja-picker-list">
                  ${lojas.map((l) => `
                    <button type="button" class="loja-picker-opt ${nota.unidadeLoja === l.nome ? 'selected' : ''}" data-loja="${escapeHtml(l.nome)}" data-id="${escapeHtml(l.codigo || l.id || '')}" data-cnpj="${escapeHtml(l.cnpj || '')}" data-end="${escapeHtml(l.endereco || '')}">
                      <div class="loja-opt-info">
                        <span class="loja-opt-nome">${escapeHtml(l.nome)}</span>
                        ${l.endereco ? `<span class="loja-opt-end">${escapeHtml(l.endereco)}</span>` : ''}
                      </div>
                      ${nota.unidadeLoja === l.nome ? '<i data-lucide="check" style="width:14px; height:14px; flex-shrink:0;"></i>' : ''}
                    </button>
                  `).join('')}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="form-group" style="margin-bottom:16px;">
          <label class="form-label">
            <span>Espaço Alocado <span class="required">*</span></span>
            <span class="helper">Selecione o espaço referente a esta nota</span>
          </label>
          <div class="espacos-pills-container">
            ${ESPACOS_LISTA.map((esp) => {
              const ativo = nota.espacos[0] === esp.val;
              return `
                <label class="espaco-pill ${ativo ? 'selected' : ''}">
                  <input type="radio" name="espaco_${nota.uid}" value="${escapeHtml(esp.val)}" ${ativo ? 'checked' : ''}>
                  <i data-lucide="${esp.icon}" style="width:14px; height:14px;"></i>
                  <span>${escapeHtml(esp.label)}</span>
                </label>
              `;
            }).join('')}
          </div>
        </div>

        <div class="form-group" style="margin-bottom:14px;">
          <label class="form-label">
            <span>Anexar Nota Fiscal (1 XML e/ou 1 PDF desta nota) <span class="required">*</span></span>
          </label>
          ${nota.arquivos.length === 0 ? `
            <div class="dropzone-container nota-dropzone">
              <div class="dropzone-icon">
                <i data-lucide="upload-cloud" style="width:22px; height:22px;"></i>
              </div>
              <div class="dropzone-title">Clique aqui ou arraste o XML e/ou PDF desta nota</div>
              <div class="dropzone-subtitle">Envie apenas os arquivos desta nota fiscal (1 XML e/ou 1 PDF)</div>
              <div class="dropzone-formats">
                <span class="format-tag">.XML</span>
                <span class="format-tag">.PDF</span>
              </div>
              <div>
                <span class="nota-dropzone-cta">
                  <i data-lucide="folder-open" style="width:14px; height:14px;"></i>
                  <span>Selecionar arquivos</span>
                </span>
              </div>
              <input type="file" class="nota-file-input" accept=".xml,.pdf" multiple style="display:none;">
            </div>
          ` : ''}

          <div class="attached-files-list">
            ${nota.arquivos.map((item, fIdx) => `
              <div class="file-row">
                <div class="file-info">
                  <i data-lucide="${item.type === 'xml' ? 'file-code-2' : 'file-text'}" class="${item.type === 'xml' ? 'file-icon-xml' : 'file-icon-pdf'}" style="width:18px; height:18px;"></i>
                  <strong>${escapeHtml(item.file.name)}</strong>
                  <span style="color:var(--text-light); font-size:12px;">(${(item.file.size / 1024).toFixed(1)} KB)</span>
                </div>
                <button type="button" class="btn-remove-file" data-file-idx="${fIdx}" title="Remover arquivo">
                  <i data-lucide="trash-2" style="width:15px; height:15px;"></i>
                </button>
              </div>
            `).join('')}
          </div>

          ${nota.arquivos.length > 0 && nota.arquivos.length < 2 ? `
            <div>
              <button type="button" class="btn-add-complement">
                <i data-lucide="plus" style="width:14px; height:14px;"></i>
                <span>Anexar ${nota.arquivos.some((a) => a.type === 'xml') ? 'PDF' : 'XML'} complementar (opcional)</span>
              </button>
              <input type="file" class="nota-complement-input" accept="${nota.arquivos.some((a) => a.type === 'xml') ? '.pdf' : '.xml'}" style="display:none;">
            </div>
          ` : ''}

          ${nota.xmlParsedInfo ? `
            <div class="parsed-xml-card active">
              <div class="parsed-xml-badge">
                <i data-lucide="check-circle-2" style="width:14px; height:14px;"></i>
                <span>XML lido automaticamente</span>
              </div>
              <div class="parsed-meta-grid">
                <div class="meta-item">
                  <span class="meta-label">Nº da Nota</span>
                  <span class="meta-value">${escapeHtml(nota.xmlParsedInfo.numero)}</span>
                </div>
                <div class="meta-item">
                  <span class="meta-label">Data de Emissão</span>
                  <span class="meta-value">${escapeHtml(nota.xmlParsedInfo.dataEmissao || 'Não informada')}</span>
                </div>
                <div class="meta-item">
                  <span class="meta-label">Valor Líquido</span>
                  <span class="meta-value highlight">${formatarMoeda(nota.xmlParsedInfo.valorLiquido)}</span>
                </div>
                <div class="meta-item">
                  <span class="meta-label">Retenções</span>
                  <span class="meta-value">${formatarMoeda(nota.xmlParsedInfo.retencoes)}</span>
                </div>
              </div>
            </div>
          ` : ''}
        </div>

        <div class="form-grid">
          <div class="form-group">
            <label class="form-label">
              <span>Código do Contrato</span>
              <span class="helper">Opcional</span>
            </label>
            <input type="text" class="form-input nota-input-contrato" placeholder="Ex: LOC-042" value="${escapeHtml(nota.codigoContrato)}">
          </div>
          <div class="form-group">
            <label class="form-label">
              <span>Observações</span>
              <span class="helper">Opcional</span>
            </label>
            <input type="text" class="form-input nota-input-obs" placeholder="Detalhes adicionais desta nota" value="${escapeHtml(nota.observacoes)}">
          </div>
        </div>
      `;

      const removeNotaBtn = card.querySelector('[data-action="remove-nota"]');
      if (removeNotaBtn) {
        removeNotaBtn.addEventListener('click', () => {
          appState.notas = appState.notas.filter((n) => n.uid !== nota.uid);
          renderizarNotas();
        });
      }

      card.querySelectorAll('.investida-card').forEach((invCard) => {
        invCard.addEventListener('click', () => {
          const novaInv = invCard.dataset.investida;
          if (nota.investida !== novaInv) {
            nota.investida = novaInv;
            nota.unidadeLoja = '';
            nota.unidadeLojaLabel = '';
            nota.lojaId = '';
            nota.cnpjTomadorEsperado = '';
            renderizarNotas();
          }
        });
      });

      const lojaPicker = card.querySelector('.loja-picker');
      const lojaBtn = lojaPicker.querySelector('.loja-picker-btn');
      const lojaSearch = lojaPicker.querySelector('.loja-picker-search');
      const lojaList = lojaPicker.querySelector('.loja-picker-list');

      lojaBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const vaiAbrir = !lojaPicker.classList.contains('open');
        document.querySelectorAll('.loja-picker.open').forEach((p) => {
          p.classList.remove('open');
          const b = p.querySelector('.loja-picker-btn');
          if (b) b.setAttribute('aria-expanded', 'false');
        });
        if (vaiAbrir) {
          lojaPicker.classList.add('open');
          lojaBtn.setAttribute('aria-expanded', 'true');
          lojaSearch.value = '';
          lojaList.querySelectorAll('.loja-picker-opt').forEach((o) => { o.style.display = ''; });
          const emptyEl = lojaList.querySelector('.loja-picker-empty');
          if (emptyEl) emptyEl.remove();
          setTimeout(() => lojaSearch.focus(), 10);
        }
      });

      lojaPicker.querySelector('.loja-picker-menu').addEventListener('click', (e) => {
        e.stopPropagation();
      });

      lojaSearch.addEventListener('input', () => {
        const termo = lojaSearch.value.trim().toLowerCase();
        let visiveis = 0;
        lojaList.querySelectorAll('.loja-picker-opt').forEach((opt) => {
          const match = !termo || opt.dataset.loja.toLowerCase().includes(termo);
          opt.style.display = match ? '' : 'none';
          if (match) visiveis++;
        });
        let emptyEl = lojaList.querySelector('.loja-picker-empty');
        if (visiveis === 0) {
          if (!emptyEl) {
            emptyEl = document.createElement('div');
            emptyEl.className = 'loja-picker-empty';
            emptyEl.textContent = 'Nenhuma unidade encontrada.';
            lojaList.appendChild(emptyEl);
          }
        } else if (emptyEl) {
          emptyEl.remove();
        }
      });

      lojaList.querySelectorAll('.loja-picker-opt').forEach((opt) => {
        opt.addEventListener('click', () => {
          nota.unidadeLoja = opt.dataset.loja;
          nota.lojaId = opt.dataset.id || '';
          nota.cnpjTomadorEsperado = opt.dataset.cnpj || '';
          nota.unidadeLojaLabel = opt.dataset.end ? `${opt.dataset.loja} — ${opt.dataset.end}` : opt.dataset.loja;
          lojaPicker.classList.remove('open');
          renderizarNotas();
        });
      });

      card.querySelectorAll('.espaco-pill input[type="radio"]').forEach((rb) => {
        rb.addEventListener('change', () => {
          card.querySelectorAll('.espaco-pill').forEach((p) => p.classList.remove('selected'));
          const pill = rb.closest('.espaco-pill');
          if (pill && rb.checked) pill.classList.add('selected');
          nota.espacos = rb.checked && rb.value ? [rb.value] : [];
        });
      });

      const dropzone = card.querySelector('.nota-dropzone');
      const fileInput = card.querySelector('.nota-file-input');
      if (dropzone && fileInput) {
        dropzone.addEventListener('click', () => fileInput.click());
        fileInput.addEventListener('change', (e) => {
          if (e.target.files && e.target.files.length) {
            processarArquivosNota(nota, e.target.files);
          }
          fileInput.value = '';
        });
        ['dragenter', 'dragover'].forEach((ev) => {
          dropzone.addEventListener(ev, (e) => {
            e.preventDefault();
            e.stopPropagation();
            dropzone.classList.add('dragover');
          });
        });
        ['dragleave', 'drop'].forEach((ev) => {
          dropzone.addEventListener(ev, (e) => {
            e.preventDefault();
            e.stopPropagation();
            dropzone.classList.remove('dragover');
          });
        });
        dropzone.addEventListener('drop', (e) => {
          if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length) {
            processarArquivosNota(nota, e.dataTransfer.files);
          }
        });
      }

      const btnComp = card.querySelector('.btn-add-complement');
      const inpComp = card.querySelector('.nota-complement-input');
      if (btnComp && inpComp) {
        btnComp.addEventListener('click', () => inpComp.click());
        inpComp.addEventListener('change', (e) => {
          if (e.target.files && e.target.files.length) {
            processarArquivosNota(nota, e.target.files);
          }
          inpComp.value = '';
        });
      }

      card.querySelectorAll('.btn-remove-file').forEach((btn) => {
        btn.addEventListener('click', () => {
          const fIdx = parseInt(btn.dataset.fileIdx, 10);
          const removed = nota.arquivos.splice(fIdx, 1)[0];
          if (removed && removed.type === 'xml') {
            atualizarResumoXmlNota(nota);
          }
          renderizarNotas();
        });
      });

      card.querySelector('.nota-input-contrato').addEventListener('input', (e) => {
        nota.codigoContrato = e.target.value;
      });
      card.querySelector('.nota-input-obs').addEventListener('input', (e) => {
        nota.observacoes = e.target.value;
      });

      notasContainer.appendChild(card);
    });

    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  document.addEventListener('click', () => {
    document.querySelectorAll('.loja-picker.open').forEach((p) => {
      p.classList.remove('open');
      const b = p.querySelector('.loja-picker-btn');
      if (b) b.setAttribute('aria-expanded', 'false');
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.loja-picker.open').forEach((p) => {
        p.classList.remove('open');
        const b = p.querySelector('.loja-picker-btn');
        if (b) b.setAttribute('aria-expanded', 'false');
      });
    }
  });

  appState.notas.push(criarNotaEstado(null));
  renderizarNotas();

  if (btnAddNota) {
    btnAddNota.addEventListener('click', () => {
      const ultima = appState.notas[appState.notas.length - 1] || null;
      appState.notas.push(criarNotaEstado(ultima));
      renderizarNotas();
      const cards = notasContainer.querySelectorAll('.nota-card');
      const novoCard = cards[cards.length - 1];
      if (novoCard) novoCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }

  const lerArquivoBase64 = (file) => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Falha ao ler arquivo ' + file.name));
    reader.readAsDataURL(file);
  });

  formLocador.addEventListener('submit', async (e) => {
    e.preventDefault();

    const cnpjClean = cnpjInput.value.replace(/\D/g, '');
    if (!validarCpfOuCnpj(cnpjClean)) {
      alert('Por favor, informe um CPF ou CNPJ válido para o locador.');
      cnpjInput.focus();
      return;
    }

    for (let i = 0; i < appState.notas.length; i++) {
      const n = appState.notas[i];
      const num = i + 1;
      if (!n.investida) {
        alert(`Selecione a Rede / Investida da Nota Fiscal #${num}.`);
        return;
      }
      if (!n.unidadeLoja) {
        alert(`Selecione a Unidade / Loja da Nota Fiscal #${num}.`);
        const btn = notasContainer.querySelector(`.nota-card[data-uid="${n.uid}"] .loja-picker-btn`);
        if (btn) btn.focus();
        return;
      }
      if (!n.espacos || n.espacos.length === 0) {
        alert(`Selecione ao menos um Espaço Alocado na Nota Fiscal #${num}.`);
        return;
      }
      if (!n.arquivos || n.arquivos.length === 0) {
        alert(`Anexe o arquivo XML ou PDF da Nota Fiscal #${num}.`);
        return;
      }
    }

    const btnSubmit = document.getElementById('btnSubmit');
    const originalBtnHtml = btnSubmit.innerHTML;
    btnSubmit.disabled = true;

    const locador = {
      cnpj: cnpjClean,
      cnpjFormatado: mascaraCpfOuCnpj(cnpjClean),
      razaoSocial: razaoInput.value.trim(),
      contatoNome: nomeContatoInput ? nomeContatoInput.value.trim() : '',
      email: emailInput.value.trim(),
      telefone: telInput.value.trim()
    };

    const apiEndpoint = window.PORTAL_API_URL || 'https://ferramentas.plurix.com/api/public/notas-locacao';
    const enviados = [];

    try {
      for (let i = 0; i < appState.notas.length; i++) {
        const nota = appState.notas[i];
        btnSubmit.innerHTML = `
          <span class="spinner" style="width:16px; height:16px; border:2px solid #fff; border-top-color:transparent; border-radius:50%; display:inline-block; animation:spin 0.6s linear infinite;"></span>
          <span>Transmitindo Nota ${i + 1} de ${appState.notas.length}...</span>
        `;

        const agora = new Date();
        const anoMes = `${agora.getFullYear()}${String(agora.getMonth() + 1).padStart(2, '0')}`;
        const randNum = Math.floor(10000 + Math.random() * 90000);
        const protocolo = `PLX-LOC-${anoMes}-${randNum}`;

        const arquivosSerializados = await Promise.all(
          nota.arquivos.map(async (a) => ({
            name: a.file.name,
            type: a.type,
            size: a.file.size,
            parsedData: a.parsedData || null,
            contentBase64: await lerArquivoBase64(a.file)
          }))
        );

        const xmlInfo = nota.xmlParsedInfo || {};
        const espacoStr = nota.espacos.join(', ');
        const apiBody = {
          protocolo,
          cnpjLocador: locador.cnpjFormatado,
          razaoSocial: locador.razaoSocial,
          nomeContato: locador.contatoNome,
          emailRecibo: locador.email,
          telefone: locador.telefone,
          investida: nota.investida,
          lojaId: nota.lojaId || nota.unidadeLoja,
          lojaNome: nota.unidadeLoja,
          cnpjTomadorEsperado: nota.cnpjTomadorEsperado || undefined,
          espaco: espacoStr,
          competencia: inputCompetencia.value,
          numeroNf: xmlInfo.numero || nota.codigoContrato.trim() || 'S/N',
          dataEmissao: xmlInfo.dataEmissao || '',
          valorBruto: Number(xmlInfo.valorBruto || xmlInfo.valorLiquido || 0),
          valorLiquido: Number(xmlInfo.valorLiquido || xmlInfo.valorBruto || 0),
          retencoes: Number(xmlInfo.retencoes || 0),
          chaveCodigo: xmlInfo.chaveOuCodigo || '',
          observacoes: nota.observacoes.trim(),
          arquivos: arquivosSerializados
        };

        const resp = await fetch(apiEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(apiBody)
        });

        const resData = await resp.json();
        if (!resp.ok || !resData.success) {
          throw new Error(`Nota #${i + 1}: ${resData.error || 'Erro ao registrar nota no servidor.'}`);
        }

        enviados.push({
          uid: nota.uid,
          protocolo: resData.protocolo || protocolo,
          investida: nota.investida,
          unidadeLoja: nota.unidadeLoja,
          espaco: espacoStr,
          numeroNf: apiBody.numeroNf,
          arquivos: nota.arquivos.map((a) => a.file.name)
        });
      }
    } catch (err) {
      console.error('[Portal do Locador] Falha ao transmitir nota:', err);
      if (enviados.length > 0) {
        const idsEnviados = new Set(enviados.map((item) => item.uid));
        appState.notas = appState.notas.filter((n) => !idsEnviados.has(n.uid));
        renderizarNotas();
      }
      btnSubmit.disabled = false;
      btnSubmit.innerHTML = originalBtnHtml;
      const avisoParcial = enviados.length > 0
        ? `\n\nAs ${enviados.length} primeiras notas já foram enviadas (${enviados.map((x) => x.protocolo).join(', ')}) e removidas da fila. Corrija a nota restante e envie novamente.`
        : '';
      alert(`Não foi possível concluir o envio.${avisoParcial}\n\nDetalhe: ${err.message}`);
      return;
    }

    try {
      const historico = JSON.parse(localStorage.getItem('plx_locador_envios') || '[]');
      enviados.forEach((ev) => {
        historico.unshift({
          protocolo: ev.protocolo,
          dataHoraEnvio: new Date().toISOString(),
          locador,
          imovel: { investida: ev.investida, unidadeLoja: ev.unidadeLoja, espaco: ev.espaco },
          competencia: inputCompetencia.value,
          arquivosAnexados: ev.arquivos
        });
      });
      localStorage.setItem('plx_locador_envios', JSON.stringify(historico));
    } catch (_) {}

    exibirTelaSucesso(enviados, locador);
  });

  function exibirTelaSucesso(enviados, locador) {
    portalFormCard.style.display = 'none';
    successScreen.classList.add('active');

    const protoEl = document.getElementById('protoNumber');
    const listaMulti = document.getElementById('protocoloListaMulti');

    if (enviados.length === 1) {
      protoEl.textContent = enviados[0].protocolo;
      if (listaMulti) {
        listaMulti.style.display = 'none';
        listaMulti.innerHTML = '';
      }
    } else {
      protoEl.textContent = `${enviados.length} protocolos gerados`;
      if (listaMulti) {
        listaMulti.style.display = 'flex';
        listaMulti.innerHTML = enviados.map((ev, idx) => `
          <div class="protocolo-item">
            <div>
              <strong>Nota #${idx + 1} (NF ${escapeHtml(ev.numeroNf)})</strong>
              <div style="color:var(--text-muted); font-size:12px;">${escapeHtml(ev.investida)} · ${escapeHtml(ev.unidadeLoja)} · ${escapeHtml(ev.espaco)}</div>
            </div>
            <span style="font-family:monospace; font-weight:700; color:var(--plx-navy);">${escapeHtml(ev.protocolo)}</span>
          </div>
        `).join('');
      }
    }

    document.getElementById('resumoLocador').textContent = `${locador.razaoSocial} (${locador.cnpjFormatado})`;
    document.getElementById('resumoInvestida').textContent = enviados.map((ev) => `${ev.investida} · ${ev.unidadeLoja}`).join(' | ');
    document.getElementById('resumoEspaco').textContent = enviados.map((ev) => ev.espaco).join(' | ');
    document.getElementById('resumoArquivos').textContent = enviados.flatMap((ev) => ev.arquivos).join(', ');
    document.getElementById('resumoData').textContent = new Date().toLocaleString('pt-BR');

    document.querySelectorAll('.step-item').forEach((step) => {
      step.classList.remove('active');
      step.classList.add('completed');
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const btnPrint = document.getElementById('btnPrintProtocol');
  if (btnPrint) {
    btnPrint.addEventListener('click', () => window.print());
  }

  const btnNovoEnvio = document.getElementById('btnNovoEnvio');
  if (btnNovoEnvio) {
    btnNovoEnvio.addEventListener('click', () => window.location.reload());
  }
});
