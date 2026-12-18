const data = [
{
 category: "perkalian",
 items: [
  { id: 1, q: "Hasil dari $3 \\times 4$ adalah?", options: [
    { v: "$12$", c: true }, { v: "$7$", c: false }, { v: "$9$", c: false }, { v: "$10$", c: false }
  ]},
  { id: 2, q: "Hasil dari $6 \\times 7$ adalah?", options: [
    { v: "$42$", c: true }, { v: "$36$", c: false }, { v: "$48$", c: false }, { v: "$40$", c: false }
  ]},
  { id: 3, q: "Hasil dari $8 \\times 9$ adalah?", options: [
    { v: "$72$", c: true }, { v: "$63$", c: false }, { v: "$81$", c: false }, { v: "$70$", c: false }
  ]},
  { id: 4, q: "Hasil dari $2 \\times 3 \\times 4$ adalah?", options: [
    { v: "$24$", c: true }, { v: "$18$", c: false }, { v: "$20$", c: false }, { v: "$12$", c: false }
  ]},
  { id: 5, q: "Hasil dari $5 \\times 6$ adalah?", options: [
    { v: "$30$", c: true }, { v: "$25$", c: false }, { v: "$35$", c: false }, { v: "$24$", c: false }
  ]},
  { id: 6, q: "Hasil dari $12 \\times 5$ adalah?", options: [
    { v: "$60$", c: true }, { v: "$50$", c: false }, { v: "$65$", c: false }, { v: "$55$", c: false }
  ]},
  { id: 7, q: "Hasil dari $15 \\times 6$ adalah?", options: [
    { v: "$90$", c: true }, { v: "$80$", c: false }, { v: "$95$", c: false }, { v: "$85$", c: false }
  ]},
  { id: 8, q: "Hasil dari $23 \\times 4$ adalah?", options: [
    { v: "$92$", c: true }, { v: "$82$", c: false }, { v: "$96$", c: false }, { v: "$88$", c: false }
  ]},
  { id: 9, q: "Hasil dari $2 \\times 3 \\times 8$ adalah?", options: [
    { v: "$48$", c: true }, { v: "$36$", c: false }, { v: "$42$", c: false }, { v: "$54$", c: false }
  ]},
  { id: 10, q: "Hasil dari $13 \\times 12$ adalah?", options: [
    { v: "$156$", c: true }, { v: "$146$", c: false }, { v: "$166$", c: false }, { v: "$136$", c: false }
  ]},
  { id: 11, q: "Hasil dari $25 \\times 4$ adalah?", options: [
    { v: "$100$", c: true }, { v: "$90$", c: false }, { v: "$110$", c: false }, { v: "$80$", c: false }
  ]},
  { id: 12, q: "Hasil dari $17 \\times 6$ adalah?", options: [
    { v: "$102$", c: true }, { v: "$92$", c: false }, { v: "$112$", c: false }, { v: "$96$", c: false }
  ]},
  { id: 13, q: "Hasil dari $27 \\times 14$ adalah?", options: [
    { v: "$378$", c: true }, { v: "$368$", c: false }, { v: "$388$", c: false }, { v: "$358$", c: false }
  ]},
  { id: 14, q: "Hasil dari $32 \\times 12$ adalah?", options: [
    { v: "$384$", c: true }, { v: "$374$", c: false }, { v: "$394$", c: false }, { v: "$364$", c: false }
  ]},
  { id: 15, q: "Hasil dari $125 \\times 4$ adalah?", options: [
    { v: "$500$", c: true }, { v: "$450$", c: false }, { v: "$550$", c: false }, { v: "$400$", c: false }
  ]},
  { id: 16, q: "Hasil dari $48 \\times 37$ adalah?", options: [
    { v: "$1776$", c: true }, { v: "$1766$", c: false }, { v: "$1786$", c: false }, { v: "$1676$", c: false }
  ]},
  { id: 17, q: "Hasil dari $2{,}5 \\times 4$ adalah?", options: [
    { v: "$10$", c: true }, { v: "$8$", c: false }, { v: "$12$", c: false }, { v: "$6{,}5$", c: false }
  ]},
  { id: 18, q: "Hasil dari $0{,}5 \\times 0{,}4$ adalah?", options: [
    { v: "$0{,}2$", c: true }, { v: "$0{,}02$", c: false }, { v: "$2$", c: false }, { v: "$0{,}9$", c: false }
  ]},
  { id: 19, q: "Hasil dari $3 \\times 4 \\times 25$ adalah?", options: [
    { v: "$300$", c: true }, { v: "$250$", c: false }, { v: "$350$", c: false }, { v: "$200$", c: false }
  ]},
  { id: 20, q: "Hasil dari $125 \\times 24$ adalah?", options: [
    { v: "$3000$", c: true }, { v: "$2900$", c: false }, { v: "$3100$", c: false }, { v: "$2800$", c: false }
  ]},
  { id: 21, q: "Hasil dari $36 \\times 25$ adalah?", options: [
    { v: "$900$", c: true }, { v: "$800$", c: false }, { v: "$950$", c: false }, { v: "$1000$", c: false }
  ]},
  { id: 22, q: "Hasil dari $250 \\times 12$ adalah?", options: [
    { v: "$3000$", c: true }, { v: "$2500$", c: false }, { v: "$3500$", c: false }, { v: "$2000$", c: false }
  ]},
  { id: 23, q: "Hasil dari $45 \\times 6 \\times 2$ adalah?", options: [
    { v: "$540$", c: true }, { v: "$450$", c: false }, { v: "$640$", c: false }, { v: "$500$", c: false }
  ]},
  { id: 24, q: "Hasil dari $128 \\times 15$ adalah?", options: [
    { v: "$1920$", c: true }, { v: "$1820$", c: false }, { v: "$2020$", c: false }, { v: "$1720$", c: false }
  ]},
  { id: 25, q: "Hasil dari $375 \\times 24$ adalah?", options: [
    { v: "$9000$", c: true }, { v: "$8900$", c: false }, { v: "$9100$", c: false }, { v: "$8500$", c: false }
  ]}
]
},
{
 category: "pembagian",
 items: [
  { id: 1, q: "Hasil dari $8 \\div 2$ adalah?", options: [
    { v: "$4$", c: true }, { v: "$6$", c: false }, { v: "$2$", c: false }, { v: "$5$", c: false }
  ]},
  { id: 2, q: "Hasil dari $12 \\div 3$ adalah?", options: [
    { v: "$4$", c: true }, { v: "$3$", c: false }, { v: "$6$", c: false }, { v: "$5$", c: false }
  ]},
  { id: 3, q: "Hasil dari $20 \\div 4$ adalah?", options: [
    { v: "$5$", c: true }, { v: "$4$", c: false }, { v: "$6$", c: false }, { v: "$8$", c: false }
  ]},
  { id: 4, q: "Hasil dari $36 \\div 6$ adalah?", options: [
    { v: "$6$", c: true }, { v: "$5$", c: false }, { v: "$7$", c: false }, { v: "$8$", c: false }
  ]},
  { id: 5, q: "Hasil dari $45 \\div 5$ adalah?", options: [
    { v: "$9$", c: true }, { v: "$8$", c: false }, { v: "$10$", c: false }, { v: "$7$", c: false }
  ]},
  { id: 6, q: "Hasil dari $72 \\div 8$ adalah?", options: [
    { v: "$9$", c: true }, { v: "$8$", c: false }, { v: "$10$", c: false }, { v: "$7$", c: false }
  ]},
  { id: 7, q: "Hasil dari $100 \\div 4$ adalah?", options: [
    { v: "$25$", c: true }, { v: "$20$", c: false }, { v: "$30$", c: false }, { v: "$24$", c: false }
  ]},
  { id: 8, q: "Hasil dari $96 \\div 6$ adalah?", options: [
    { v: "$16$", c: true }, { v: "$14$", c: false }, { v: "$18$", c: false }, { v: "$12$", c: false }
  ]},
  { id: 9, q: "Hasil dari $84 \\div 7$ adalah?", options: [
    { v: "$12$", c: true }, { v: "$11$", c: false }, { v: "$13$", c: false }, { v: "$14$", c: false }
  ]},
  { id: 10, q: "Hasil dari $144 \\div 12$ adalah?", options: [
    { v: "$12$", c: true }, { v: "$10$", c: false }, { v: "$14$", c: false }, { v: "$11$", c: false }
  ]},
  { id: 11, q: "Hasil dari $120 \\div 5 \\div 4$ adalah?", options: [
    { v: "$6$", c: true }, { v: "$5$", c: false }, { v: "$8$", c: false }, { v: "$4$", c: false }
  ]},
  { id: 12, q: "Hasil dari $180 \\div 6$ adalah?", options: [
    { v: "$30$", c: true }, { v: "$25$", c: false }, { v: "$35$", c: false }, { v: "$28$", c: false }
  ]},
  { id: 13, q: "Hasil dari $225 \\div 15$ adalah?", options: [
    { v: "$15$", c: true }, { v: "$12$", c: false }, { v: "$18$", c: false }, { v: "$14$", c: false }
  ]},
  { id: 14, q: "Hasil dari $100 \\div 4 \\div 5$ adalah?", options: [
    { v: "$5$", c: true }, { v: "$4$", c: false }, { v: "$6$", c: false }, { v: "$8$", c: false }
  ]},
  { id: 15, q: "Hasil dari $250 \\div 5$ adalah?", options: [
    { v: "$50$", c: true }, { v: "$40$", c: false }, { v: "$60$", c: false }, { v: "$45$", c: false }
  ]},
  { id: 16, q: "Hasil dari $300 \\div 12$ adalah?", options: [
    { v: "$25$", c: true }, { v: "$20$", c: false }, { v: "$30$", c: false }, { v: "$24$", c: false }
  ]},
  { id: 17, q: "Hasil dari $144 \\div 6 \\div 2$ adalah?", options: [
    { v: "$12$", c: true }, { v: "$10$", c: false }, { v: "$14$", c: false }, { v: "$8$", c: false }
  ]},
  { id: 18, q: "Hasil dari $1000 \\div 8$ adalah?", options: [
    { v: "$125$", c: true }, { v: "$120$", c: false }, { v: "$130$", c: false }, { v: "$115$", c: false }
  ]},
  { id: 19, q: "Hasil dari $360 \\div 15$ adalah?", options: [
    { v: "$24$", c: true }, { v: "$20$", c: false }, { v: "$26$", c: false }, { v: "$22$", c: false }
  ]},
  { id: 20, q: "Hasil dari $625 \\div 25$ adalah?", options: [
    { v: "$25$", c: true }, { v: "$20$", c: false }, { v: "$30$", c: false }, { v: "$24$", c: false }
  ]},
  { id: 21, q: "Hasil dari $12{,}5 \\div 2{,}5$ adalah?", options: [
    { v: "$5$", c: true }, { v: "$4$", c: false }, { v: "$6$", c: false }, { v: "$2{,}5$", c: false }
  ]},
  { id: 22, q: "Hasil dari $0{,}48 \\div 0{,}6$ adalah?", options: [
    { v: "$0{,}8$", c: true }, { v: "$0{,}08$", c: false }, { v: "$8$", c: false }, { v: "$0{,}7$", c: false }
  ]},
  { id: 23, q: "Hasil dari $720 \\div 8 \\div 3$ adalah?", options: [
    { v: "$30$", c: true }, { v: "$25$", c: false }, { v: "$35$", c: false }, { v: "$28$", c: false }
  ]},
  { id: 24, q: "Hasil dari $1024 \\div 16$ adalah?", options: [
    { v: "$64$", c: true }, { v: "$60$", c: false }, { v: "$68$", c: false }, { v: "$56$", c: false }
  ]},
  { id: 25, q: "Hasil dari $1575 \\div 15$ adalah?", options: [
    { v: "$105$", c: true }, { v: "$95$", c: false }, { v: "$115$", c: false }, { v: "$100$", c: false }
  ]}
]
},
{
 category: "persen",
 items: [
  { id: 1, q: "Hasil dari $50\\%$ dari $20$ adalah?", options: [
    { v: "$10$", c: true }, { v: "$5$", c: false }, { v: "$15$", c: false }, { v: "$20$", c: false }
  ]},
  { id: 2, q: "Hasil dari $25\\%$ dari $40$ adalah?", options: [
    { v: "$10$", c: true }, { v: "$15$", c: false }, { v: "$5$", c: false }, { v: "$20$", c: false }
  ]},
  { id: 3, q: "Hasil dari $10\\%$ dari $50$ adalah?", options: [
    { v: "$5$", c: true }, { v: "$10$", c: false }, { v: "$15$", c: false }, { v: "$2{,}5$", c: false }
  ]},
  { id: 4, q: "Hasil dari $20\\%$ dari $100$ adalah?", options: [
    { v: "$20$", c: true }, { v: "$10$", c: false }, { v: "$25$", c: false }, { v: "$30$", c: false }
  ]},
  { id: 5, q: "Hasil dari $75\\%$ dari $80$ adalah?", options: [
    { v: "$60$", c: true }, { v: "$55$", c: false }, { v: "$65$", c: false }, { v: "$70$", c: false }
  ]},
  { id: 6, q: "Hasil dari $30\\%$ dari $200$ adalah?", options: [
    { v: "$60$", c: true }, { v: "$50$", c: false }, { v: "$70$", c: false }, { v: "$40$", c: false }
  ]},
  { id: 7, q: "Hasil dari $15\\%$ dari $60$ adalah?", options: [
    { v: "$9$", c: true }, { v: "$8$", c: false }, { v: "$10$", c: false }, { v: "$6$", c: false }
  ]},
  { id: 8, q: "Hasil dari $40\\%$ dari $150$ adalah?", options: [
    { v: "$60$", c: true }, { v: "$50$", c: false }, { v: "$70$", c: false }, { v: "$55$", c: false }
  ]},
  { id: 9, q: "Hasil dari $12\\%$ dari $50$ adalah?", options: [
    { v: "$6$", c: true }, { v: "$5$", c: false }, { v: "$7$", c: false }, { v: "$8$", c: false }
  ]},
  { id: 10, q: "Hasil dari $5\\%$ dari $300$ adalah?", options: [
    { v: "$15$", c: true }, { v: "$10$", c: false }, { v: "$20$", c: false }, { v: "$25$", c: false }
  ]},
  { id: 11, q: "Hasil dari $35\\%$ dari $80$ adalah?", options: [
    { v: "$28$", c: true }, { v: "$24$", c: false }, { v: "$32$", c: false }, { v: "$26$", c: false }
  ]},
  { id: 12, q: "Hasil dari $60\\%$ dari $250$ adalah?", options: [
    { v: "$150$", c: true }, { v: "$140$", c: false }, { v: "$160$", c: false }, { v: "$130$", c: false }
  ]},
  { id: 13, q: "Hasil dari $24\\%$ dari $150$ adalah?", options: [
    { v: "$36$", c: true }, { v: "$30$", c: false }, { v: "$42$", c: false }, { v: "$34$", c: false }
  ]},
  { id: 14, q: "Hasil dari $45\\%$ dari $200$ adalah?", options: [
    { v: "$90$", c: true }, { v: "$80$", c: false }, { v: "$100$", c: false }, { v: "$85$", c: false }
  ]},
  { id: 15, q: "Hasil dari $18\\%$ dari $250$ adalah?", options: [
    { v: "$45$", c: true }, { v: "$40$", c: false }, { v: "$50$", c: false }, { v: "$35$", c: false }
  ]},
  { id: 16, q: "Hasil dari $125\\%$ dari $80$ adalah?", options: [
    { v: "$100$", c: true }, { v: "$90$", c: false }, { v: "$110$", c: false }, { v: "$120$", c: false }
  ]},
  { id: 17, q: "Hasil dari $8\\%$ dari $1.500$ adalah?", options: [
    { v: "$120$", c: true }, { v: "$100$", c: false }, { v: "$140$", c: false }, { v: "$150$", c: false }
  ]},
  { id: 18, q: "Hasil dari $55\\%$ dari $400$ adalah?", options: [
    { v: "$220$", c: true }, { v: "$200$", c: false }, { v: "$240$", c: false }, { v: "$210$", c: false }
  ]},
  { id: 19, q: "Hasil dari $72\\%$ dari $125$ adalah?", options: [
    { v: "$90$", c: true }, { v: "$80$", c: false }, { v: "$100$", c: false }, { v: "$85$", c: false }
  ]},
  { id: 20, q: "Hasil dari $150\\%$ dari $240$ adalah?", options: [
    { v: "$360$", c: true }, { v: "$340$", c: false }, { v: "$380$", c: false }, { v: "$320$", c: false }
  ]},
  { id: 21, q: "Hasil dari $6{,}5\\%$ dari $400$ adalah?", options: [
    { v: "$26$", c: true }, { v: "$24$", c: false }, { v: "$28$", c: false }, { v: "$32$", c: false }
  ]},
  { id: 22, q: "Hasil dari $12{,}5\\%$ dari $640$ adalah?", options: [
    { v: "$80$", c: true }, { v: "$70$", c: false }, { v: "$90$", c: false }, { v: "$75$", c: false }
  ]},
  { id: 23, q: "Hasil dari $37{,}5\\%$ dari $200$ adalah?", options: [
    { v: "$75$", c: true }, { v: "$70$", c: false }, { v: "$80$", c: false }, { v: "$85$", c: false }
  ]},
  { id: 24, q: "Hasil dari $87{,}5\\%$ dari $160$ adalah?", options: [
    { v: "$140$", c: true }, { v: "$130$", c: false }, { v: "$150$", c: false }, { v: "$145$", c: false }
  ]},
  { id: 25, q: "Hasil dari $62{,}5\\%$ dari $320$ adalah?", options: [
    { v: "$200$", c: true }, { v: "$190$", c: false }, { v: "$210$", c: false }, { v: "$180$", c: false }
  ]}
]
},
{
 category: "operasi-hitung-campuran",
 items: [
  { id: 1, q: "Hasil dari $2 + 3 \\times 4$ adalah?", options: [
    { v: "$14$", c: true }, { v: "$20$", c: false }, { v: "$11$", c: false }, { v: "$24$", c: false }
  ]},
  { id: 2, q: "Hasil dari $10 - 2 \\times 3$ adalah?", options: [
    { v: "$4$", c: true }, { v: "$24$", c: false }, { v: "$6$", c: false }, { v: "$8$", c: false }
  ]},
  { id: 3, q: "Hasil dari $8 + 12 \\div 4$ adalah?", options: [
    { v: "$11$", c: true }, { v: "$5$", c: false }, { v: "$14$", c: false }, { v: "$20$", c: false }
  ]},
  { id: 4, q: "Hasil dari $20 - 15 \\div 5$ adalah?", options: [
    { v: "$17$", c: true }, { v: "$1$", c: false }, { v: "$14$", c: false }, { v: "$19$", c: false }
  ]},
  { id: 5, q: "Hasil dari $5 \\times 6 - 8$ adalah?", options: [
    { v: "$22$", c: true }, { v: "$38$", c: false }, { v: "$20$", c: false }, { v: "$18$", c: false }
  ]},
  { id: 6, q: "Hasil dari $36 \\div 6 + 7$ adalah?", options: [
    { v: "$13$", c: true }, { v: "$6$", c: false }, { v: "$11$", c: false }, { v: "$15$", c: false }
  ]},
  { id: 7, q: "Hasil dari $4 + 5 \\times 6 - 10$ adalah?", options: [
    { v: "$24$", c: true }, { v: "$44$", c: false }, { v: "$30$", c: false }, { v: "$20$", c: false }
  ]},
  { id: 8, q: "Hasil dari $18 \\div 3 \\times 4$ adalah?", options: [
    { v: "$24$", c: true }, { v: "$1{,}5$", c: false }, { v: "$12$", c: false }, { v: "$22$", c: false }
  ]},
  { id: 9, q: "Hasil dari $30 - 8 \\times 2 + 5$ adalah?", options: [
    { v: "$19$", c: true }, { v: "$49$", c: false }, { v: "$13$", c: false }, { v: "$21$", c: false }
  ]},
  { id: 10, q: "Hasil dari $(7 + 3) \\times 4$ adalah?", options: [
    { v: "$40$", c: true }, { v: "$19$", c: false }, { v: "$28$", c: false }, { v: "$34$", c: false }
  ]},
  { id: 11, q: "Hasil dari $(20 - 5) \\div 3$ adalah?", options: [
    { v: "$5$", c: true }, { v: "$15$", c: false }, { v: "$3$", c: false }, { v: "$6$", c: false }
  ]},
  { id: 12, q: "Hasil dari $50 - (12 + 8) \\times 2$ adalah?", options: [
    { v: "$10$", c: true }, { v: "$60$", c: false }, { v: "$30$", c: false }, { v: "$20$", c: false }
  ]},
  { id: 13, q: "Hasil dari $100 \\div (5 \\times 2) + 12$ adalah?", options: [
    { v: "$22$", c: true }, { v: "$10$", c: false }, { v: "$17$", c: false }, { v: "$32$", c: false }
  ]},
  { id: 14, q: "Hasil dari $15 + 6 \\times 4 - 18 \\div 3$ adalah?", options: [
    { v: "$33$", c: true }, { v: "$63$", c: false }, { v: "$39$", c: false }, { v: "$27$", c: false }
  ]},
  { id: 15, q: "Hasil dari $(8 + 4) \\times (10 - 6)$ adalah?", options: [
    { v: "$48$", c: true }, { v: "$36$", c: false }, { v: "$42$", c: false }, { v: "$28$", c: false }
  ]},
  { id: 16, q: "Hasil dari $72 \\div (3 \\times 4) + 5$ adalah?", options: [
    { v: "$11$", c: true }, { v: "$6$", c: false }, { v: "$14$", c: false }, { v: "$9$", c: false }
  ]},
  { id: 17, q: "Hasil dari $25 \\times 2 - (10 + 15) \\div 5$ adalah?", options: [
    { v: "$45$", c: true }, { v: "$49$", c: false }, { v: "$50$", c: false }, { v: "$40$", c: false }
  ]},
  { id: 18, q: "Hasil dari $120 \\div 4 - 6 \\times 3$ adalah?", options: [
    { v: "$12$", c: true }, { v: "$60$", c: false }, { v: "$18$", c: false }, { v: "$6$", c: false }
  ]},
  { id: 19, q: "Hasil dari $(15 + 9) \\div (8 - 4) \\times 3$ adalah?", options: [
    { v: "$18$", c: true }, { v: "$24$", c: false }, { v: "$12$", c: false }, { v: "$6$", c: false }
  ]},
  { id: 20, q: "Hasil dari $2{,}5 \\times 4 + 3 \\times 1{,}5$ adalah?", options: [
    { v: "$14{,}5$", c: true }, { v: "$10$", c: false }, { v: "$13$", c: false }, { v: "$16$", c: false }
  ]},
  { id: 21, q: "Hasil dari $100 - (25 \\times 2 + 30) \\div 8$ adalah?", options: [
    { v: "$90$", c: true }, { v: "$85$", c: false }, { v: "$95$", c: false }, { v: "$80$", c: false }
  ]},
  { id: 22, q: "Hasil dari $3 \\times (4 + 6) - 2 \\times (10 - 7)$ adalah?", options: [
    { v: "$24$", c: true }, { v: "$30$", c: false }, { v: "$18$", c: false }, { v: "$36$", c: false }
  ]},
  { id: 23, q: "Hasil dari $(48 \\div 6 + 2) \\times (15 - 10)$ adalah?", options: [
    { v: "$50$", c: true }, { v: "$30$", c: false }, { v: "$45$", c: false }, { v: "$40$", c: false }
  ]},
  { id: 24, q: "Hasil dari $240 \\div (12 - 4) \\times 3 - 5$ adalah?", options: [
    { v: "$85$", c: true }, { v: "$30$", c: false }, { v: "$90$", c: false }, { v: "$75$", c: false }
  ]},
  { id: 25, q: "Hasil dari $(2{,}5 + 1{,}5) \\times (20 \\div 4) - 3 \\times 4$ adalah?", options: [
    { v: "$8$", c: true }, { v: "$12$", c: false }, { v: "$14$", c: false }, { v: "$20$", c: false }
  ]}
]
},
{
 category: "desimal",
 items: [
  { id: 1, q: "Hasil dari $0{,}5 + 0{,}3$ adalah?", options: [
    { v: "$0{,}8$", c: true }, { v: "$0{,}6$", c: false }, { v: "$0{,}7$", c: false }, { v: "$0{,}9$", c: false }
  ]},
  { id: 2, q: "Hasil dari $1{,}2 + 0{,}8$ adalah?", options: [
    { v: "$2$", c: true }, { v: "$2{,}1$", c: false }, { v: "$1{,}9$", c: false }, { v: "$2{,}2$", c: false }
  ]},
  { id: 3, q: "Hasil dari $2{,}5 - 0{,}7$ adalah?", options: [
    { v: "$1{,}8$", c: true }, { v: "$1{,}2$", c: false }, { v: "$2{,}2$", c: false }, { v: "$1{,}7$", c: false }
  ]},
  { id: 4, q: "Hasil dari $0{,}4 \\times 10$ adalah?", options: [
    { v: "$4$", c: true }, { v: "$0{,}04$", c: false }, { v: "$40$", c: false }, { v: "$0{,}4$", c: false }
  ]},
  { id: 5, q: "Hasil dari $3{,}6 \\div 10$ adalah?", options: [
    { v: "$0{,}36$", c: true }, { v: "$0{,}036$", c: false }, { v: "$3{,}6$", c: false }, { v: "$36$", c: false }
  ]},
  { id: 6, q: "Hasil dari $0{,}25 + 0{,}75$ adalah?", options: [
    { v: "$1$", c: true }, { v: "$1{,}25$", c: false }, { v: "$0{,}9$", c: false }, { v: "$0{,}75$", c: false }
  ]},
  { id: 7, q: "Hasil dari $1{,}5 \\times 2$ adalah?", options: [
    { v: "$3$", c: true }, { v: "$2{,}5$", c: false }, { v: "$1{,}7$", c: false }, { v: "$3{,}5$", c: false }
  ]},
  { id: 8, q: "Hasil dari $4{,}8 \\div 2$ adalah?", options: [
    { v: "$2{,}4$", c: true }, { v: "$2{,}2$", c: false }, { v: "$24$", c: false }, { v: "$1{,}4$", c: false }
  ]},
  { id: 9, q: "Hasil dari $0{,}7 \\times 0{,}3$ adalah?", options: [
    { v: "$0{,}21$", c: true }, { v: "$0{,}10$", c: false }, { v: "$2{,}1$", c: false }, { v: "$0{,}37$", c: false }
  ]},
  { id: 10, q: "Hasil dari $1{,}25 + 2{,}75$ adalah?", options: [
    { v: "$4$", c: true }, { v: "$4{,}1$", c: false }, { v: "$3{,}9$", c: false }, { v: "$4{,}25$", c: false }
  ]},
  { id: 11, q: "Hasil dari $5{,}6 - 2{,}9$ adalah?", options: [
    { v: "$2{,}7$", c: true }, { v: "$3{,}7$", c: false }, { v: "$2{,}3$", c: false }, { v: "$2{,}9$", c: false }
  ]},
  { id: 12, q: "Hasil dari $0{,}12 \\times 100$ adalah?", options: [
    { v: "$12$", c: true }, { v: "$1{,}2$", c: false }, { v: "$120$", c: false }, { v: "$0{,}012$", c: false }
  ]},
  { id: 13, q: "Hasil dari $7{,}2 \\div 0{,}8$ adalah?", options: [
    { v: "$9$", c: true }, { v: "$0{,}9$", c: false }, { v: "$8$", c: false }, { v: "$9{,}1$", c: false }
  ]},
  { id: 14, q: "Hasil dari $0{,}15 + 0{,}85$ adalah?", options: [
    { v: "$1$", c: true }, { v: "$1{,}1$", c: false }, { v: "$0{,}9$", c: false }, { v: "$0{,}95$", c: false }
  ]},
  { id: 15, q: "Hasil dari $2{,}4 \\times 1{,}5$ adalah?", options: [
    { v: "$3{,}6$", c: true }, { v: "$3{,}2$", c: false }, { v: "$2{,}9$", c: false }, { v: "$4{,}0$", c: false }
  ]},
  { id: 16, q: "Hasil dari $9{,}6 \\div 1{,}2$ adalah?", options: [
    { v: "$8$", c: true }, { v: "$0{,}8$", c: false }, { v: "$9$", c: false }, { v: "$7{,}5$", c: false }
  ]},
  { id: 17, q: "Hasil dari $3{,}75 + 4{,}25 - 2{,}5$ adalah?", options: [
    { v: "$5{,}5$", c: true }, { v: "$5{,}25$", c: false }, { v: "$6{,}5$", c: false }, { v: "$4{,}5$", c: false }
  ]},
  { id: 18, q: "Hasil dari $1{,}2 \\times 0{,}5$ adalah?", options: [
    { v: "$0{,}6$", c: true }, { v: "$0{,}06$", c: false }, { v: "$6$", c: false }, { v: "$0{,}5$", c: false }
  ]},
  { id: 19, q: "Hasil dari $0{,}36 \\div 0{,}4$ adalah?", options: [
    { v: "$0{,}9$", c: true }, { v: "$0{,}09$", c: false }, { v: "$9$", c: false }, { v: "$0{,}8$", c: false }
  ]},
  { id: 20, q: "Hasil dari $12{,}5 - 3{,}75$ adalah?", options: [
    { v: "$8{,}75$", c: true }, { v: "$8{,}25$", c: false }, { v: "$9{,}25$", c: false }, { v: "$8{,}5$", c: false }
  ]},
  { id: 21, q: "Hasil dari $0{,}125 \\times 8$ adalah?", options: [
    { v: "$1$", c: true }, { v: "$0{,}1$", c: false }, { v: "$10$", c: false }, { v: "$0{,}125$", c: false }
  ]},
  { id: 22, q: "Hasil dari $15{,}6 \\div 2{,}4$ adalah?", options: [
    { v: "$6{,}5$", c: true }, { v: "$6{,}4$", c: false }, { v: "$7{,}5$", c: false }, { v: "$5{,}5$", c: false }
  ]},
  { id: 23, q: "Hasil dari $4{,}25 + 3{,}8 - 2{,}15$ adalah?", options: [
    { v: "$5{,}9$", c: true }, { v: "$5{,}8$", c: false }, { v: "$6{,}0$", c: false }, { v: "$6{,}1$", c: false }
  ]},
  { id: 24, q: "Hasil dari $2{,}75 \\times 1{,}2$ adalah?", options: [
    { v: "$3{,}3$", c: true }, { v: "$3{,}0$", c: false }, { v: "$3{,}25$", c: false }, { v: "$3{,}5$", c: false }
  ]},
  { id: 25, q: "Hasil dari $0{,}048 \\div 0{,}12$ adalah?", options: [
    { v: "$0{,}4$", c: true }, { v: "$0{,}04$", c: false }, { v: "$4$", c: false }, { v: "$0{,}3$", c: false }
  ]}
]
},
{
 category: "notasi-ilmiah",
 items: [
  { id: 1, q: "Bentuk notasi ilmiah dari $0{,}00045$ adalah?", options: [
    { v: "$4{,}5 \\times 10^{-4}$", c: true }, { v: "$4{,}5 \\times 10^{-3}$", c: false }, { v: "$45 \\times 10^{-5}$", c: false }, { v: "$4{,}5 \\times 10^{4}$", c: false }
  ]},
  { id: 2, q: "Bentuk notasi ilmiah dari $3.000.000$ adalah?", options: [
    { v: "$3 \\times 10^{6}$", c: true }, { v: "$3 \\times 10^{5}$", c: false }, { v: "$30 \\times 10^{5}$", c: false }, { v: "$3 \\times 10^{-6}$", c: false }
  ]},
  { id: 3, q: "Bentuk notasi ilmiah dari $0{,}0000012$ adalah?", options: [
    { v: "$1{,}2 \\times 10^{-6}$", c: true }, { v: "$1{,}2 \\times 10^{-5}$", c: false }, { v: "$12 \\times 10^{-7}$", c: false }, { v: "$1{,}2 \\times 10^{6}$", c: false }
  ]},
  { id: 4, q: "Bentuk notasi ilmiah dari $2.500$ adalah?", options: [
    { v: "$2{,}5 \\times 10^{3}$", c: true }, { v: "$2{,}5 \\times 10^{2}$", c: false }, { v: "$25 \\times 10^{2}$", c: false }, { v: "$2{,}5 \\times 10^{-3}$", c: false }
  ]},
  { id: 5, q: "Bentuk notasi ilmiah dari $0{,}00008$ adalah?", options: [
    { v: "$8 \\times 10^{-5}$", c: true }, { v: "$8 \\times 10^{-4}$", c: false }, { v: "$8 \\times 10^{-6}$", c: false }, { v: "$8 \\times 10^{5}$", c: false }
  ]},
  { id: 6, q: "Hasil dari $(2 \\times 10^{3}) \\times (3 \\times 10^{2})$ adalah?", options: [
    { v: "$6 \\times 10^{5}$", c: true }, { v: "$6 \\times 10^{6}$", c: false }, { v: "$5 \\times 10^{5}$", c: false }, { v: "$6 \\times 10^{4}$", c: false }
  ]},
  { id: 7, q: "Hasil dari $(4 \\times 10^{-2}) \\times (5 \\times 10^{3})$ adalah?", options: [
    { v: "$2 \\times 10^{2}$", c: true }, { v: "$2 \\times 10^{1}$", c: false }, { v: "$20 \\times 10^{1}$", c: false }, { v: "$2 \\times 10^{3}$", c: false }
  ]},
  { id: 8, q: "Hasil dari $(6 \\times 10^{5}) \\div (2 \\times 10^{3})$ adalah?", options: [
    { v: "$3 \\times 10^{2}$", c: true }, { v: "$3 \\times 10^{8}$", c: false }, { v: "$3 \\times 10^{3}$", c: false }, { v: "$3 \\times 10^{1}$", c: false }
  ]},
  { id: 9, q: "Hasil dari $(8 \\times 10^{-3}) \\div (2 \\times 10^{-5})$ adalah?", options: [
    { v: "$4 \\times 10^{2}$", c: true }, { v: "$4 \\times 10^{-8}$", c: false }, { v: "$4 \\times 10^{-2}$", c: false }, { v: "$4 \\times 10^{3}$", c: false }
  ]},
  { id: 10, q: "Hasil dari $(5 \\times 10^{4}) + (3 \\times 10^{4})$ adalah?", options: [
    { v: "$8 \\times 10^{4}$", c: true }, { v: "$8 \\times 10^{8}$", c: false }, { v: "$15 \\times 10^{4}$", c: false }, { v: "$8 \\times 10^{5}$", c: false }
  ]},
  { id: 11, q: "Hasil dari $(7 \\times 10^{5}) - (2 \\times 10^{5})$ adalah?", options: [
    { v: "$5 \\times 10^{5}$", c: true }, { v: "$5 \\times 10^{0}$", c: false }, { v: "$5 \\times 10^{10}$", c: false }, { v: "$5 \\times 10^{4}$", c: false }
  ]},
  { id: 12, q: "Hasil dari $(3 \\times 10^{2}) + (4 \\times 10^{3})$ adalah?", options: [
    { v: "$4{,}3 \\times 10^{3}$", c: true }, { v: "$7 \\times 10^{3}$", c: false }, { v: "$4{,}3 \\times 10^{2}$", c: false }, { v: "$3{,}4 \\times 10^{3}$", c: false }
  ]},
  { id: 13, q: "Hasil dari $(2 \\times 10^{-3}) + (5 \\times 10^{-4})$ adalah?", options: [
    { v: "$2{,}5 \\times 10^{-3}$", c: true }, { v: "$7 \\times 10^{-3}$", c: false }, { v: "$2{,}5 \\times 10^{-4}$", c: false }, { v: "$7 \\times 10^{-7}$", c: false }
  ]},
  { id: 14, q: "Hasil dari $(6 \\times 10^{7}) - (4 \\times 10^{6})$ adalah?", options: [
    { v: "$5{,}6 \\times 10^{7}$", c: true }, { v: "$2 \\times 10^{7}$", c: false }, { v: "$5{,}6 \\times 10^{6}$", c: false }, { v: "$5{,}6 \\times 10^{8}$", c: false }
  ]},
  { id: 15, q: "Hasil dari $(1{,}5 \\times 10^{4}) \\times (2 \\times 10^{-2})$ adalah?", options: [
    { v: "$3 \\times 10^{2}$", c: true }, { v: "$3 \\times 10^{6}$", c: false }, { v: "$3 \\times 10^{-8}$", c: false }, { v: "$3 \\times 10^{3}$", c: false }
  ]},
  { id: 16, q: "Hasil dari $(8 \\times 10^{-6}) \\times (5 \\times 10^{4})$ adalah?", options: [
    { v: "$4 \\times 10^{-1}$", c: true }, { v: "$4 \\times 10^{-11}$", c: false }, { v: "$4 \\times 10^{-2}$", c: false }, { v: "$40 \\times 10^{-1}$", c: false }
  ]},
  { id: 17, q: "Hasil dari $(9 \\times 10^{8}) \\div (3 \\times 10^{-2})$ adalah?", options: [
    { v: "$3 \\times 10^{10}$", c: true }, { v: "$3 \\times 10^{6}$", c: false }, { v: "$3 \\times 10^{-10}$", c: false }, { v: "$3 \\times 10^{4}$", c: false }
  ]},
  { id: 18, q: "Hasil dari $(2{,}4 \\times 10^{-5}) \\div (8 \\times 10^{-7})$ adalah?", options: [
    { v: "$3 \\times 10^{1}$", c: true }, { v: "$3 \\times 10^{-12}$", c: false }, { v: "$3 \\times 10^{-1}$", c: false }, { v: "$0{,}3 \\times 10^{1}$", c: false }
  ]},
  { id: 19, q: "Hasil dari $(4{,}5 \\times 10^{3}) + (2{,}5 \\times 10^{3})$ adalah?", options: [
    { v: "$7 \\times 10^{3}$", c: true }, { v: "$7 \\times 10^{6}$", c: false }, { v: "$6{,}75 \\times 10^{3}$", c: false }, { v: "$7 \\times 10^{2}$", c: false }
  ]},
  { id: 20, q: "Hasil dari $(1{,}2 \\times 10^{-4}) - (4 \\times 10^{-5})$ adalah?", options: [
    { v: "$8 \\times 10^{-5}$", c: true }, { v: "$8 \\times 10^{-9}$", c: false }, { v: "$8 \\times 10^{-4}$", c: false }, { v: "$1{,}16 \\times 10^{-4}$", c: false }
  ]},
  { id: 21, q: "Hasil dari $\\dfrac{3 \\times 10^{5} \\times 4 \\times 10^{-2}}{6 \\times 10^{1}}$ adalah?", options: [
    { v: "$2 \\times 10^{2}$", c: true }, { v: "$2 \\times 10^{4}$", c: false }, { v: "$2 \\times 10^{0}$", c: false }, { v: "$2 \\times 10^{6}$", c: false }
  ]},
  { id: 22, q: "Hasil dari $(7{,}5 \\times 10^{6}) + (2{,}5 \\times 10^{7})$ adalah?", options: [
    { v: "$3{,}25 \\times 10^{7}$", c: true }, { v: "$1 \\times 10^{7}$", c: false }, { v: "$3{,}25 \\times 10^{6}$", c: false }, { v: "$1 \\times 10^{8}$", c: false }
  ]},
  { id: 23, q: "Hasil dari $(6 \\times 10^{-3}) - (2{,}5 \\times 10^{-4})$ adalah?", options: [
    { v: "$5{,}75 \\times 10^{-3}$", c: true }, { v: "$3{,}5 \\times 10^{-3}$", c: false }, { v: "$5{,}75 \\times 10^{-4}$", c: false }, { v: "$3{,}5 \\times 10^{-4}$", c: false }
  ]},
  { id: 24, q: "Hasil dari $(8 \\times 10^{-2})^{2}$ adalah?", options: [
    { v: "$6{,}4 \\times 10^{-3}$", c: true }, { v: "$6{,}4 \\times 10^{-4}$", c: false }, { v: "$64 \\times 10^{-3}$", c: false }, { v: "$1{,}6 \\times 10^{-3}$", c: false }
  ]},
  { id: 25, q: "Hasil dari $\\dfrac{(2 \\times 10^{3})^{3}}{4 \\times 10^{4}}$ adalah?", options: [
    { v: "$2 \\times 10^{5}$", c: true }, { v: "$2 \\times 10^{4}$", c: false }, { v: "$2 \\times 10^{6}$", c: false }, { v: "$4 \\times 10^{5}$", c: false }
  ]}
]
},
{
 category: "pengukuran-dan-satuan",
 items: [
  { id: 1, q: "Hasil dari $1\\text{ km} + 500\\text{ m}$ adalah?", options: [
    { v: "$1.500\\text{ m}$", c: true }, { v: "$600\\text{ m}$", c: false }, { v: "$1.500\\text{ km}$", c: false }, { v: "$501\\text{ m}$", c: false }
  ]},
  { id: 2, q: "Hasil dari $2\\text{ kg} + 300\\text{ g}$ adalah?", options: [
    { v: "$2.300\\text{ g}$", c: true }, { v: "$500\\text{ g}$", c: false }, { v: "$2.300\\text{ kg}$", c: false }, { v: "$2{,}3\\text{ g}$", c: false }
  ]},
  { id: 3, q: "Hasil dari $1\\text{ jam} + 30\\text{ menit}$ adalah?", options: [
    { v: "$90\\text{ menit}$", c: true }, { v: "$30\\text{ menit}$", c: false }, { v: "$130\\text{ menit}$", c: false }, { v: "$60\\text{ menit}$", c: false }
  ]},
  { id: 4, q: "Hasil dari $3\\text{ m} - 50\\text{ cm}$ adalah?", options: [
    { v: "$250\\text{ cm}$", c: true }, { v: "$247\\text{ cm}$", c: false }, { v: "$350\\text{ cm}$", c: false }, { v: "$2{,}5\\text{ cm}$", c: false }
  ]},
  { id: 5, q: "Hasil dari $2\\text{ liter} + 500\\text{ mL}$ adalah?", options: [
    { v: "$2.500\\text{ mL}$", c: true }, { v: "$700\\text{ mL}$", c: false }, { v: "$2.500\\text{ liter}$", c: false }, { v: "$250\\text{ mL}$", c: false }
  ]},
  { id: 6, q: "Hasil dari $5\\text{ km} \\times 1000$ adalah?", options: [
    { v: "$5.000\\text{ m}$", c: true }, { v: "$500\\text{ m}$", c: false }, { v: "$50.000\\text{ m}$", c: false }, { v: "$5.000\\text{ km}$", c: false }
  ]},
  { id: 7, q: "Hasil dari $750\\text{ g} \\div 1000$ dalam kg adalah?", options: [
    { v: "$0{,}75\\text{ kg}$", c: true }, { v: "$7{,}5\\text{ kg}$", c: false }, { v: "$75\\text{ kg}$", c: false }, { v: "$0{,}075\\text{ kg}$", c: false }
  ]},
  { id: 8, q: "Hasil dari $2\\text{ jam} 15\\text{ menit} + 45\\text{ menit}$ adalah?", options: [
    { v: "$3\\text{ jam}$", c: true }, { v: "$2\\text{ jam} 60\\text{ menit}$", c: false }, { v: "$2\\text{ jam} 45\\text{ menit}$", c: false }, { v: "$3\\text{ jam} 30\\text{ menit}$", c: false }
  ]},
  { id: 9, q: "Hasil dari $4{,}5\\text{ m} + 25\\text{ cm}$ adalah?", options: [
    { v: "$475\\text{ cm}$", c: true }, { v: "$70\\text{ cm}$", c: false }, { v: "$4{,}75\\text{ cm}$", c: false }, { v: "$455\\text{ cm}$", c: false }
  ]},
  { id: 10, q: "Hasil dari $3\\text{ ton} + 500\\text{ kg}$ adalah?", options: [
    { v: "$3.500\\text{ kg}$", c: true }, { v: "$800\\text{ kg}$", c: false }, { v: "$3.500\\text{ ton}$", c: false }, { v: "$350\\text{ kg}$", c: false }
  ]},
  { id: 11, q: "Hasil dari $2\\text{ m}^{2}$ dalam $\\text{cm}^{2}$ adalah?", options: [
    { v: "$20.000\\text{ cm}^{2}$", c: true }, { v: "$200\\text{ cm}^{2}$", c: false }, { v: "$2.000\\text{ cm}^{2}$", c: false }, { v: "$200.000\\text{ cm}^{2}$", c: false }
  ]},
  { id: 12, q: "Hasil dari $5\\text{ km/jam}$ dalam m/menit adalah?", options: [
    { v: "$83{,}33\\text{ m/menit}$", c: true }, { v: "$300\\text{ m/menit}$", c: false }, { v: "$50\\text{ m/menit}$", c: false }, { v: "$500\\text{ m/menit}$", c: false }
  ]},
  { id: 13, q: "Hasil dari $1{,}5\\text{ liter} - 250\\text{ mL}$ adalah?", options: [
    { v: "$1.250\\text{ mL}$", c: true }, { v: "$1.350\\text{ mL}$", c: false }, { v: "$1{,}25\\text{ mL}$", c: false }, { v: "$1.500\\text{ mL}$", c: false }
  ]},
  { id: 14, q: "Hasil dari $90\\text{ menit}$ dalam jam adalah?", options: [
    { v: "$1{,}5\\text{ jam}$", c: true }, { v: "$0{,}9\\text{ jam}$", c: false }, { v: "$9\\text{ jam}$", c: false }, { v: "$1{,}9\\text{ jam}$", c: false }
  ]},
  { id: 15, q: "Hasil dari $3\\text{ kg} - 750\\text{ g}$ adalah?", options: [
    { v: "$2.250\\text{ g}$", c: true }, { v: "$2.750\\text{ g}$", c: false }, { v: "$250\\text{ g}$", c: false }, { v: "$2{,}25\\text{ g}$", c: false }
  ]},
  { id: 16, q: "Hasil dari $2{,}5\\text{ km} \\times 4$ adalah?", options: [
    { v: "$10.000\\text{ m}$", c: true }, { v: "$1.000\\text{ m}$", c: false }, { v: "$100.000\\text{ m}$", c: false }, { v: "$2.500\\text{ m}$", c: false }
  ]},
  { id: 17, q: "Hasil dari $36\\text{ km/jam}$ dalam m/detik adalah?", options: [
    { v: "$10\\text{ m/detik}$", c: true }, { v: "$36\\text{ m/detik}$", c: false }, { v: "$6\\text{ m/detik}$", c: false }, { v: "$360\\text{ m/detik}$", c: false }
  ]},
  { id: 18, q: "Hasil dari $1\\text{ m}^{3}$ dalam liter adalah?", options: [
    { v: "$1.000\\text{ liter}$", c: true }, { v: "$100\\text{ liter}$", c: false }, { v: "$10.000\\text{ liter}$", c: false }, { v: "$1\\text{ liter}$", c: false }
  ]},
  { id: 19, q: "Hasil dari $4\\text{ hari} + 12\\text{ jam}$ dalam jam adalah?", options: [
    { v: "$108\\text{ jam}$", c: true }, { v: "$96\\text{ jam}$", c: false }, { v: "$48\\text{ jam}$", c: false }, { v: "$112\\text{ jam}$", c: false }
  ]},
  { id: 20, q: "Hasil dari $7{,}5\\text{ km} + 2.500\\text{ m}$ adalah?", options: [
    { v: "$10.000\\text{ m}$", c: true }, { v: "$9.000\\text{ m}$", c: false }, { v: "$7.500\\text{ m}$", c: false }, { v: "$10\\text{ km}$", c: false }
  ]},
  { id: 21, q: "Hasil dari $2{,}5\\text{ m}^{2}$ dalam $\\text{cm}^{2}$ adalah?", options: [
    { v: "$25.000\\text{ cm}^{2}$", c: true }, { v: "$2.500\\text{ cm}^{2}$", c: false }, { v: "$250.000\\text{ cm}^{2}$", c: false }, { v: "$250\\text{ cm}^{2}$", c: false }
  ]},
  { id: 22, q: "Hasil dari $0{,}75\\text{ ton} - 250\\text{ kg}$ adalah?", options: [
    { v: "$500\\text{ kg}$", c: true }, { v: "$250\\text{ kg}$", c: false }, { v: "$750\\text{ kg}$", c: false }, { v: "$500\\text{ ton}$", c: false }
  ]},
  { id: 23, q: "Hasil dari $54\\text{ km/jam}$ dalam m/detik adalah?", options: [
    { v: "$15\\text{ m/detik}$", c: true }, { v: "$54\\text{ m/detik}$", c: false }, { v: "$9\\text{ m/detik}$", c: false }, { v: "$150\\text{ m/detik}$", c: false }
  ]},
  { id: 24, q: "Hasil dari $1{,}25\\text{ jam} - 15\\text{ menit}$ dalam menit adalah?", options: [
    { v: "$60\\text{ menit}$", c: true }, { v: "$75\\text{ menit}$", c: false }, { v: "$90\\text{ menit}$", c: false }, { v: "$45\\text{ menit}$", c: false }
  ]},
  { id: 25, q: "Hasil dari $3{,}6\\text{ km/jam} \\times 2\\text{ jam}$ adalah?", options: [
    { v: "$7.200\\text{ m}$", c: true }, { v: "$720\\text{ m}$", c: false }, { v: "$72.000\\text{ m}$", c: false }, { v: "$3.600\\text{ m}$", c: false }
  ]}
]
},
{
 category: "aljabar-dasar",
 items: [
    { id: 1, q: "Jika $x = 4$, nilai dari $2x + 3$ adalah?", options: [
      { v: "$11$", c: true }, { v: "$10$", c: false }, { v: "$12$", c: false }, { v: "$8$", c: false }
    ]},
    { id: 2, q: "Jika $a = 5$, nilai dari $3a - 7$ adalah?", options: [
      { v: "$8$", c: true }, { v: "$7$", c: false }, { v: "$9$", c: false }, { v: "$15$", c: false }
    ]},
    { id: 3, q: "Jika $y = -2$, nilai dari $y^2 + 1$ adalah?", options: [
      { v: "$5$", c: true }, { v: "$3$", c: false }, { v: "$-3$", c: false }, { v: "$4$", c: false }
    ]},
    { id: 4, q: "Jika $p = 3$ dan $q = 4$, nilai dari $2p + q$ adalah?", options: [
      { v: "$10$", c: true }, { v: "$9$", c: false }, { v: "$11$", c: false }, { v: "$14$", c: false }
    ]},
    { id: 5, q: "Nilai $x$ yang memenuhi $x + 7 = 12$ adalah?", options: [
      { v: "$5$", c: true }, { v: "$6$", c: false }, { v: "$7$", c: false }, { v: "$19$", c: false }
    ]},
    { id: 6, q: "Nilai $x$ yang memenuhi $3x = 18$ adalah?", options: [
      { v: "$6$", c: true }, { v: "$5$", c: false }, { v: "$7$", c: false }, { v: "$9$", c: false }
    ]},
    { id: 7, q: "Nilai $x$ yang memenuhi $2x - 5 = 9$ adalah?", options: [
      { v: "$7$", c: true }, { v: "$6$", c: false }, { v: "$8$", c: false }, { v: "$2$", c: false }
    ]},
    { id: 8, q: "Nilai $x$ yang memenuhi $x/4 = 3$ adalah?", options: [
      { v: "$12$", c: true }, { v: "$7$", c: false }, { v: "$8$", c: false }, { v: "$3$", c: false }
    ]},
    { id: 9, q: "Jika $m = 2$ dan $n = 5$, nilai dari $mn - 3$ adalah?", options: [
      { v: "$7$", c: true }, { v: "$8$", c: false }, { v: "$10$", c: false }, { v: "$13$", c: false }
    ]},
    { id: 10, q: "Jika $x = 3$, nilai dari $x^2 + 2x$ adalah?", options: [
      { v: "$15$", c: true }, { v: "$12$", c: false }, { v: "$9$", c: false }, { v: "$18$", c: false }
    ]},
    { id: 11, q: "Bentuk sederhana dari $4x + 3x$ adalah?", options: [
      { v: "$7x$", c: true }, { v: "$12x$", c: false }, { v: "$7x^2$", c: false }, { v: "$x$", c: false }
    ]},
    { id: 12, q: "Bentuk sederhana dari $5a - 2a + 4$ adalah?", options: [
      { v: "$3a + 4$", c: true }, { v: "$3a$", c: false }, { v: "$7a + 4$", c: false }, { v: "$3a - 4$", c: false }
    ]},
    { id: 13, q: "Jika $x = 10$, nilai dari $(x - 4)/3$ adalah?", options: [
      { v: "$2$", c: true }, { v: "$3$", c: false }, { v: "$4$", c: false }, { v: "$6$", c: false }
    ]},
    { id: 14, q: "Jika $a = 2$ dan $b = 3$, nilai dari $a(b + 4)$ adalah?", options: [
      { v: "$14$", c: true }, { v: "$10$", c: false }, { v: "$12$", c: false }, { v: "$7$", c: false }
    ]},
    { id: 15, q: "Nilai $x$ yang memenuhi $5x + 2 = 17$ adalah?", options: [
      { v: "$3$", c: true }, { v: "$2$", c: false }, { v: "$4$", c: false }, { v: "$15$", c: false }
    ]},
    { id: 16, q: "Nilai $x$ yang memenuhi $4x - 3 = 13$ adalah?", options: [
      { v: "$4$", c: true }, { v: "$3$", c: false }, { v: "$5$", c: false }, { v: "$16$", c: false }
    ]},
    { id: 17, q: "Jika $x = -3$, nilai dari $2x + 1$ adalah?", options: [
      { v: "$-5$", c: true }, { v: "$-7$", c: false }, { v: "$-6$", c: false }, { v: "$5$", c: false }
    ]},
    { id: 18, q: "Jika $y = 4$, nilai dari $3(y - 1)$ adalah?", options: [
      { v: "$9$", c: true }, { v: "$12$", c: false }, { v: "$3$", c: false }, { v: "$15$", c: false }
    ]},
    { id: 19, q: "Jika $x = 2$ dan $y = 5$, nilai dari $x^2 + y$ adalah?", options: [
      { v: "$9$", c: true }, { v: "$7$", c: false }, { v: "$10$", c: false }, { v: "$14$", c: false }
    ]},
    { id: 20, q: "Bentuk sederhana dari $2(3x + 1)$ adalah?", options: [
      { v: "$6x + 2$", c: true }, { v: "$6x + 1$", c: false }, { v: "$5x + 2$", c: false }, { v: "$6x + 3$", c: false }
    ]},
    { id: 21, q: "Jika $a = 7$, nilai dari $a^2 - 2a$ adalah?", options: [
      { v: "$35$", c: true }, { v: "$49$", c: false }, { v: "$14$", c: false }, { v: "$21$", c: false }
    ]},
    { id: 22, q: "Nilai $x$ yang memenuhi $x/2 + 3 = 8$ adalah?", options: [
      { v: "$10$", c: true }, { v: "$5$", c: false }, { v: "$16$", c: false }, { v: "$11$", c: false }
    ]},
    { id: 23, q: "Jika $p = -1$, nilai dari $p^2 - 3p$ adalah?", options: [
      { v: "$4$", c: true }, { v: "$-2$", c: false }, { v: "$2$", c: false }, { v: "$-4$", c: false }
    ]},
    { id: 24, q: "Jika $x = 6$, nilai dari $(2x + 4)/4$ adalah?", options: [
      { v: "$4$", c: true }, { v: "$3$", c: false }, { v: "$5$", c: false }, { v: "$8$", c: false }
    ]},
    { id: 25, q: "Jika $a = 3$ dan $b = -2$, nilai dari $ab + a$ adalah?", options: [
      { v: "$-3$", c: true }, { v: "$-9$", c: false }, { v: "$3$", c: false }, { v: "$-6$", c: false }
    ]}
  ]
}
]
