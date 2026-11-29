/* ================= ATELIERS : dossiers à remplir façon tableur =================
   Plan comptable des ateliers (PCMN des fardes). cat : AI, AC (actif) ; CP, DLT, DCT (passif) ; CH, PR (résultat).
   sec (charges/produits) : E exploitation, F financier, I impôts. al : autres noms acceptés. */
const ACC={
cap:{p:'100',n:'Capital',cat:'CP',al:['apport','capital apport','capital / apport','capital social']},
rl:{p:'130',n:'Réserve légale',cat:'CP'},
benrep:{p:'14',n:'Résultat reporté',cat:'CP',al:['bénéfice reporté','perte reportée','resultat reporte']},
res:{p:'',n:'Résultat de l’exercice',cat:'CP',al:['résultat','bénéfice','bénéfice de l’exercice','perte','perte de l’exercice','résultat de l exercice','bénéfice de l exercice']},
dflt:{p:'17',n:'Dettes financières LT',cat:'DLT',al:['173','emprunt lt','emprunt à long terme','dettes financières à long terme','dette financière lt','crédit lt','emprunt bancaire lt']},
dclt:{p:'',n:'Dettes commerciales LT',cat:'DLT',al:['fournisseurs lt','dettes fournisseurs lt','dette commerciale lt']},
imm:{p:'22',n:'Immeuble',cat:'AI',al:['immeubles','construction','constructions','bâtiment','terrains et constructions','221']},
imo:{p:'23',n:'Installations, machines et outillage',cat:'AI',al:['imo','machines','machine','machine de production','outillage','installations machines et outillage']},
mob:{p:'240',n:'Mobilier',cat:'AI',al:['mobilier de bureau','mobilier et matériel de bureau','matériel de bureau']},
info:{p:'240',n:'Matériel informatique',cat:'AI',al:['ordinateur','informatique','pc']},
mr:{p:'241',n:'Matériel roulant',cat:'AI',al:['voiture','camionnette','véhicule','vehicules','véhicules']},
stmp:{p:'30',n:'Stock de matières premières',cat:'AC',al:['stock matières premières','matières premières en stock','stock mp']},
stm:{p:'34',n:'Stock de marchandises',cat:'AC',al:['stock marchandises','stocks de marchandises','stock']},
cli:{p:'400',n:'Clients',cat:'AC',al:['client','créances commerciales','créances clients','créance client','autres créances','créances','40','41']},
ccb:{p:'550',n:'CCB',cat:'AC',al:['banque','compte courant bancaire','compte bancaire','55']},
caisse:{p:'570',n:'Caisse',cat:'AC',al:['57','espèces','liquidités en caisse']},
dfct:{p:'43',n:'Dettes financières CT',cat:'DCT',al:['emprunt ct','emprunt à court terme','dettes financières à court terme','crédit ct','dette financière ct']},
fourn:{p:'440',n:'Fournisseurs',cat:'DCT',al:['44','dettes fournisseurs','fournisseur','dettes commerciales','dettes commerciales ct','fournisseurs ct','dettes fournisseurs ct']},
achmp:{p:'600',n:'Achats de matières premières',cat:'CH',sec:'E',al:['achats mp','achat de matières premières','achats de mp','approvisionnements','achats d’approvisionnements']},
ach:{p:'604',n:'Achats de marchandises',cat:'CH',sec:'E',al:['achat de marchandises','achats marchandises','achats']},
sbd:{p:'61',n:'Services et biens divers',cat:'CH',sec:'E',al:['sbd','services et biens divers','loyer','loyers','loyers payés','entretien','entretiens et réparations','entretien et réparations','eau','électricité','téléphone','assurance','assurances','fournitures','fournitures de bureau','publicité','frais de publicité','frais de communication','communication','614','610','611','612','613','615','616','617','618','619']},
rem:{p:'62',n:'Rémunérations et charges sociales',cat:'CH',sec:'E',al:['salaires','salaires et charges sociales','rémunérations']},
amort:{p:'630',n:'Amortissements',cat:'CH',sec:'E',al:['dotations aux amortissements','amortissement','63']},
aco:{p:'64',n:'Autres charges d’exploitation',cat:'CH',sec:'E',al:['taxes','autres charges d exploitation','640']},
int:{p:'65',n:'Charges financières',cat:'CH',sec:'F',al:['intérêts','intérêts sur emprunt','intérêts payés','intérêts à payer','charges financieres','650']},
imp:{p:'67',n:'Impôts sur le résultat',cat:'CH',sec:'I',al:['impôts','impôt','670']},
ventes:{p:'700',n:'Chiffre d’affaires (ventes)',cat:'PR',sec:'E',al:['70','ventes','vente','ventes de marchandises','chiffre d affaires','chiffre d’affaires','ca','prestations','prestations de services','ventes de produits finis']},
apr:{p:'74',n:'Autres produits d’exploitation',cat:'PR',sec:'E',al:['loyers perçus','autres produits d exploitation']},
pf:{p:'75',n:'Produits financiers',cat:'PR',sec:'F',al:['intérêts perçus','produits financiers','750']}
};
/* Un dossier : open = soldes de départ (montants positifs) ; ops = opérations, e = [compte, montant] (+ débit, − crédit).
   given:true = bilan de départ fourni dans l'énoncé (pas de feuille « Bilan initial »). qs = questions chiffrées. */
const DOSS=[
{id:'tp1-fmit',t:'FM-IT',src:'TP farde 1, exercice 1',ch:0,
 intro:`<p>Au 01/01/20N, MEHDI et FLORIAN constituent la société FM-IT (conseil en informatique, achat et vente de matériel IT).</p><ul><li>MEHDI apporte un immeuble estimé à 245.000,00 € et une voiture d’occasion estimée à 14.000,00 €.</li><li>FLORIAN apporte 24.000,00 € en liquide.</li><li>Ils achètent au nom de la société du mobilier et matériel de bureau pour 10.500,00 € et un stock de marchandises pour 13.000,00 €. Ils veulent démarrer avec 6.000 € en banque.</li><li>La partie des achats qu’ils ne peuvent pas payer avec leur liquide est financée par un emprunt à court terme (moins d’un an) chez Belfius.</li></ul><p>a) Capital des fondateurs ? b) Bilan de FM-IT au 01/01/20N.</p>`,
 open:{imm:245000,mr:14000,mob:10500,stm:13000,ccb:6000,cap:283000,dfct:5500},ops:[],
 qs:[{q:'a) À combien s’élève le capital (l’apport) des fondateurs ?',ans:283000,unit:'€',sol:'245.000 + 14.000 + 24.000 = 283.000 €. Le liquide de FLORIAN sert aux achats et à la banque : il n’apparaît pas comme « caisse » au bilan.'}]},
{id:'oj1-depart',t:'Bilan de départ (fonds de commerce)',src:'OJ farde 1, 1.1 exercice 1',ch:0,
 intro:`<p>Présentez le bilan de départ d’une nouvelle entreprise qui crée son fonds de commerce en acquérant :</p><ul><li>un immeuble de 250.000,00 € ;</li><li>du matériel informatique pour 2.500,00 € ;</li><li>un mobilier de bureau pour 500,00 € ;</li><li>un stock de marchandises de 20.000,00 € (40 % de ce stock est payable dans 2 mois) ;</li><li>il dépose 6.500,00 € sur son compte bancaire et met 500,00 € d’espèces en caisse.</li></ul><p>Toutes ces opérations (sauf une partie des stocks) sont financées par un apport personnel et un emprunt bancaire de 100.000,00 €. Détaillez les 4 masses bilantaires.</p><p class="note">L’énoncé ne précise pas la durée de l’emprunt : « Dettes financières LT » ou « CT » sont acceptées.</p>`,
 open:{imm:250000,info:2500,mob:500,stm:20000,ccb:6500,caisse:500,cap:172000,dflt:100000,fourn:8000},ops:[],alt:{dflt:['dfct']}},
{id:'oj1-z',t:'Société Z',src:'OJ farde 1, 1.1 exercice 2',ch:0,
 intro:`<p>X et Y constituent la société Z le 01/01/20N.</p><ul><li>X fait un apport en numéraire de 25.000,00 €.</li><li>Y fait un apport en nature de 170.000,00 € : une voiture estimée à 20.000,00 € et un immeuble estimé à 150.000,00 €.</li><li>Ensemble, ils achètent des machines pour 35.000,00 €, un stock de matières premières pour 15.000,00 €, du mobilier pour 10.000,00 € et laissent 5.000,00 € sur le CCB.</li><li>Ils contractent un crédit long terme pour tous les actifs qui ne peuvent pas être financés par le capital de départ.</li></ul><p>Établissez le bilan de départ de la société Z.</p>`,
 open:{imm:150000,mr:20000,imo:35000,mob:10000,stmp:15000,ccb:5000,cap:195000,dflt:40000},ops:[]},
{id:'oj1-abc',t:'Société ABC',src:'OJ farde 1, 1.2 exercices 1 et 2',ch:0,
 intro:`<p>A et B créent la société ABC le 01/01/20N. A apporte un immeuble de 100.000,00 € et 10.000,00 € de liquidités (mises en caisse). B apporte 20.000,00 € de liquidités (mises sur un CCB) et du mobilier pour 25.000,00 €.</p><p>Dressez le bilan d’ouverture, ouvrez les comptes, enregistrez les 4 opérations dans les comptes en T, clôturez-les et dressez le bilan final.</p><ol><li>02/01 : transfert de 4.000,00 € de la caisse vers le compte bancaire.</li><li>14/01 : achat d’une camionnette d’occasion de 18.000,00 € ; le fournisseur accorde un délai de paiement de 6 mois.</li><li>14/03 : paiement de 7.000,00 € au fournisseur de la camionnette, par virement bancaire.</li><li>20/03 : le fournisseur accepte une échéance à 15 mois pour le solde de la dette.</li></ol>`,
 open:{imm:100000,mob:25000,ccb:20000,caisse:10000,cap:155000},
 ops:[{l:'Transfert de la caisse vers le CCB : 4.000,00 €',e:[['ccb',4000],['caisse',-4000]]},
      {l:'Achat d’une camionnette 18.000,00 €, paiement à 6 mois',e:[['mr',18000],['fourn',-18000]]},
      {l:'Paiement de 7.000,00 € au fournisseur par banque',e:[['fourn',7000],['ccb',-7000]]},
      {l:'Échéance à 15 mois pour le solde de la dette fournisseur',e:[['fourn',11000],['dclt',-11000]]}]},
{id:'tp1-guntop',t:'GUNTOP',src:'TP farde 1, exercice 2',ch:0,
 intro:`<p>Au 01/01/20N, la société industrielle GUNTOP est fondée par Eric MAVER qui apporte un capital de 210.000,00 €. Le reste est emprunté chez ING, remboursable à plus d’un an. Avec cet argent, il investit dans : immeuble 259.000,00 € ; camionnette 22.000,00 € ; IMO 8.500,00 € ; CCB ING 18.000,00 € ; caisse 900,00 €.</p><p>a) Bilan initial et ouverture des comptes. b) Opérations de 20N :</p><ol><li>Complément de crédit long terme ING de 20.000,00 €, versé sur le compte courant (ECB).</li><li>Facture du fournisseur DESIGN : mobilier de bureau 5.000,00 € (paiement 30 jours).</li><li>Règlement de la facture DESIGN par banque (ECB).</li><li>Achat d’une nouvelle machine de production de 21.000,00 € au fournisseur TOOLY (facture, 30 jours fin de mois).</li><li>Règlement de 50 % de la facture TOOLY par banque (ECB).</li></ol><p>c) Bilan final au 31/12/20N.</p>`,
 open:{imm:259000,mr:22000,imo:8500,ccb:18000,caisse:900,cap:210000,dflt:98400},
 ops:[{l:'Complément de crédit LT ING versé sur le CCB : 20.000,00 €',e:[['ccb',20000],['dflt',-20000]]},
      {l:'Facture DESIGN, mobilier de bureau : 5.000,00 €',e:[['mob',5000],['fourn',-5000]]},
      {l:'Paiement de DESIGN par banque',e:[['fourn',5000],['ccb',-5000]]},
      {l:'Facture TOOLY, machine de production : 21.000,00 €',e:[['imo',21000],['fourn',-21000]]},
      {l:'Paiement de 50 % de TOOLY par banque',e:[['fourn',10500],['ccb',-10500]]}]},
{id:'tp1-ecoconseil',t:'ECOCONSEIL',src:'TP farde 1, exercice 3',ch:0,
 intro:`<p>Au 01/01/20N, ROBIN et RANIA constituent ECOCONSEIL ; chacun apporte 15.000,00 € : ROBIN libère 15.000,00 € sur un CCB BNP PARIBAS, RANIA apporte une voiture d’occasion. Grâce à un emprunt BNP PARIBAS, ils achètent du mobilier de bureau pour 6.250,00 € et alimentent une caisse de 250,00 €. L’emprunt est remboursable à 25 % dans moins d’un an, le solde à plus d’un an.</p><ol><li>Achat d’un PC portable 1.200,00 €, paiement à 8 jours (facture VDB).</li><li>Paiement de la facture du PC par banque.</li><li>Achat d’un immeuble de 260.000 € financé par un emprunt hypothécaire BNP PARIBAS remboursable en 15 ans.</li><li>Transfert du CCB vers la caisse : 200,00 €.</li><li>Achat d’un logiciel (intégré au PC portable) : 3.250,00 € (facture ODO).</li><li>Paiement au grand comptant par banque de la facture ODO.</li></ol><p class="note">Choix de correction : le logiciel, intégré au PC, va au compte du matériel informatique. Fais valider par ton prof.</p>`,
 open:{ccb:15000,mr:15000,mob:6250,caisse:250,cap:30000,dflt:4875,dfct:1625},
 ops:[{l:'Facture VDB, PC portable : 1.200,00 €',e:[['info',1200],['fourn',-1200]]},
      {l:'Paiement de VDB par banque',e:[['fourn',1200],['ccb',-1200]]},
      {l:'Immeuble 260.000 € financé par emprunt hypothécaire (15 ans)',e:[['imm',260000],['dflt',-260000]]},
      {l:'Transfert du CCB vers la caisse : 200,00 €',e:[['caisse',200],['ccb',-200]]},
      {l:'Facture ODO, logiciel intégré au PC : 3.250,00 €',e:[['info',3250],['fourn',-3250]]},
      {l:'Paiement de ODO par banque',e:[['fourn',3250],['ccb',-3250]]}]},
{id:'tp1-simon',t:'SIMON & ARTHUR',src:'TP farde 1, exercice 4',ch:1,
 intro:`<p>Le 01/01/20N, SIMON et ARTHUR constituent une société d’achat et vente de matériel informatique. SIMON apporte un immeuble (250.000,00 €) et du mobilier (10.000,00 €). ARTHUR apporte une voiture (18.750,00 €), 29.000,00 € sur le CCB et 2.500,00 € en caisse. Ils négocient un crédit ING pour acheter du mobilier pour 26.000,00 €, dont 20.000,00 € à long terme et le solde à court terme.</p><ol><li>Facture du fournisseur WIN, matériel informatique destiné à la revente, 30 jours fin de mois : 8.000,00 €.</li><li>Facture d’entretien du véhicule (garage VW) : 625,00 €, 8 jours date facture.</li><li>Facture de vente de matériel informatique au client SRL LABO, 60 jours fin de mois : 20.500,00 €.</li><li>Le client SRL LABO paie sur le CCB.</li><li>Achat d’une voiture (facture garage VW) : 22.500,00 €.</li><li>Paiement de la voiture au comptant par CCB.</li><li>Paiement du fournisseur WIN par CCB.</li><li>Facture d’eau SWDE de 850,00 €, payable par domiciliation dans 15 jours.</li><li>Remboursement du crédit à court terme ING : 6.000,00 €, prélevé sur le CCB.</li></ol><p>Comptes en T, compte de résultats et bilan final au 31/12/20N.</p>`,
 open:{imm:250000,mob:36000,mr:18750,ccb:29000,caisse:2500,cap:310250,dflt:20000,dfct:6000},
 ops:[{l:'Facture WIN, marchandises à revendre : 8.000,00 €',e:[['ach',8000],['fourn',-8000]]},
      {l:'Facture garage VW, entretien du véhicule : 625,00 €',e:[['sbd',625],['fourn',-625]]},
      {l:'Facture de vente à SRL LABO : 20.500,00 €',e:[['cli',20500],['ventes',-20500]]},
      {l:'SRL LABO paie sur le CCB',e:[['ccb',20500],['cli',-20500]]},
      {l:'Facture garage VW, achat d’une voiture : 22.500,00 €',e:[['mr',22500],['fourn',-22500]]},
      {l:'Paiement de la voiture par CCB',e:[['fourn',22500],['ccb',-22500]]},
      {l:'Paiement de WIN par CCB',e:[['fourn',8000],['ccb',-8000]]},
      {l:'Facture d’eau SWDE : 850,00 €',e:[['sbd',850],['fourn',-850]]},
      {l:'Remboursement du crédit CT ING par CCB : 6.000,00 €',e:[['dfct',6000],['ccb',-6000]]}]},
{id:'tp1-biodelices',t:'BIODELICES',src:'TP farde 1, exercice 5',ch:1,given:true,
 intro:`<p>Bilan initial au 01/01/20N de la boulangerie BIODELICES :</p><div class="scroll"><table><tr><th>Actif</th><th></th><th>Passif</th><th></th></tr><tr><td>Machines</td><td>37.500,00</td><td>Capital (apport)</td><td>30.000,00</td></tr><tr><td>Mobilier</td><td>6.000,00</td><td>Dettes financières LT</td><td>21.750,00</td></tr><tr><td>CCB</td><td>8.000,00</td><td></td><td></td></tr><tr><td>Caisse</td><td>250,00</td><td></td><td></td></tr><tr><td><b>Total</b></td><td>51.750,00</td><td><b>Total</b></td><td>51.750,00</td></tr></table></div><ol><li>Crédit supplémentaire de 8.000,00 €, remboursable à plus de 12 mois, versé sur le compte courant.</li><li>Facture de farines du fournisseur PETITMOULIN, 30 jours fin de mois : 2.250,00 €.</li><li>Facture de vente d’une machine à J. JOLI : 2.500,00 € (= valeur de la machine), 30 jours date facture.</li><li>Facture d’électricité ENGIE : 1.150,00 €, domiciliation dans 15 jours.</li><li>Facture MOBY, caisse enregistreuse tactile : 1.400,00 €.</li><li>Paiement de la caisse enregistreuse au comptant par CCB.</li><li>Paiement de PETITMOULIN par CCB.</li><li>Facture de vente de pains et pâtisseries au client COMPTOIR : 9.500,00 €.</li><li>L’opération 8 est réglée pour 9.000 € par banque et le solde par caisse.</li><li>Transfert de la caisse vers le CCB : 400,00 €.</li><li>Paiement du loyer annuel par banque : 9.000,00 €.</li></ol><p class="note">Choix de correction : farine = achats de matières premières ; caisse enregistreuse = mobilier et matériel de bureau. Fais valider par ton prof.</p>`,
 open:{imo:37500,mob:6000,ccb:8000,caisse:250,cap:30000,dflt:21750},
 ops:[{l:'Crédit LT supplémentaire versé sur le CCB : 8.000,00 €',e:[['ccb',8000],['dflt',-8000]]},
      {l:'Facture PETITMOULIN, farines : 2.250,00 €',e:[['achmp',2250],['fourn',-2250]]},
      {l:'Facture de vente d’une machine à J. JOLI : 2.500,00 €',e:[['cli',2500],['imo',-2500]]},
      {l:'Facture ENGIE, électricité : 1.150,00 €',e:[['sbd',1150],['fourn',-1150]]},
      {l:'Facture MOBY, caisse enregistreuse : 1.400,00 €',e:[['mob',1400],['fourn',-1400]]},
      {l:'Paiement de MOBY par CCB',e:[['fourn',1400],['ccb',-1400]]},
      {l:'Paiement de PETITMOULIN par CCB',e:[['fourn',2250],['ccb',-2250]]},
      {l:'Facture de vente à COMPTOIR : 9.500,00 €',e:[['cli',9500],['ventes',-9500]]},
      {l:'COMPTOIR paie 9.000 € par banque et 500 € par caisse',e:[['ccb',9000],['caisse',500],['cli',-9500]]},
      {l:'Transfert de la caisse vers le CCB : 400,00 €',e:[['ccb',400],['caisse',-400]]},
      {l:'Loyer annuel payé par banque : 9.000,00 €',e:[['sbd',9000],['ccb',-9000]]}],
 qs:[{q:'d) Si le loyer avait été de 6.000 €, quel aurait été le résultat au 31/12/20N ? (négatif si perte)',ans:100,unit:'€',sol:'Produits 9.500 − charges (2.250 + 1.150 + 6.000 = 9.400) = bénéfice de 100 €, au lieu d’une perte de 2.900 €.'}]},
{id:'tp1-bilboquet',t:'MENUISERIE BILBOQUET',src:'TP farde 1, exercice 6',ch:1,given:true,
 intro:`<p>Bilan au 01/01/20N de la MENUISERIE BILBOQUET :</p><div class="scroll"><table><tr><th>Actif</th><th></th><th>Passif</th><th></th></tr><tr><td>Immeuble</td><td>130.500,00</td><td>Capital</td><td>125.000,00</td></tr><tr><td>Machines</td><td>40.000,00</td><td>Bénéfice reporté</td><td>2.000,00</td></tr><tr><td>Mobilier</td><td>2.000,00</td><td>Dettes financières LT</td><td>40.500,00</td></tr><tr><td>Créances clients</td><td>8.000,00</td><td>Dettes financières CT</td><td>23.000,00</td></tr><tr><td>CCB</td><td>10.750,00</td><td>Fournisseurs CT</td><td>2.000,00</td></tr><tr><td>Caisse</td><td>1.250,00</td><td></td><td></td></tr><tr><td><b>Total</b></td><td>192.500,00</td><td><b>Total</b></td><td>192.500,00</td></tr></table></div><ol><li>Restauration de meubles pour le client WOOD : 14.000,00 €, 30 jours fin de mois.</li><li>WOOD règle sa facture sur le CCB.</li><li>Achat de vernis chez XYLOX : 600,00 €.</li><li>Paiement du vernis au grand comptant par caisse.</li><li>Achat d’une ponceuse : 500,00 €, 60 jours fin de mois (facture RENOV).</li><li>Remboursement par banque d’une partie du crédit CT : 15.000,00 €.</li><li>Facture de téléphone PROXIMUS : 725,00 €, 15 jours.</li><li>Paiement de la facture de téléphone par banque.</li><li>Apport de mobilier par un actionnaire : 3.000,00 € (augmentation de capital).</li></ol><p class="note">Choix de correction : vernis = achats de matières premières ; ponceuse (plus de 250 €) = machines. Au bilan final, le résultat peut être écrit seul ou ajouté au bénéfice reporté.</p>`,
 open:{imm:130500,imo:40000,mob:2000,cli:8000,ccb:10750,caisse:1250,cap:125000,benrep:2000,dflt:40500,dfct:23000,fourn:2000},
 ops:[{l:'Facture de vente au client WOOD : 14.000,00 €',e:[['cli',14000],['ventes',-14000]]},
      {l:'WOOD paie sur le CCB',e:[['ccb',14000],['cli',-14000]]},
      {l:'Facture XYLOX, vernis : 600,00 €',e:[['achmp',600],['fourn',-600]]},
      {l:'Paiement de XYLOX par caisse',e:[['fourn',600],['caisse',-600]]},
      {l:'Facture RENOV, ponceuse : 500,00 €',e:[['imo',500],['fourn',-500]]},
      {l:'Remboursement du crédit CT par banque : 15.000,00 €',e:[['dfct',15000],['ccb',-15000]]},
      {l:'Facture PROXIMUS, téléphone : 725,00 €',e:[['sbd',725],['fourn',-725]]},
      {l:'Paiement de PROXIMUS par banque',e:[['fourn',725],['ccb',-725]]},
      {l:'Apport de mobilier par un actionnaire : 3.000,00 €',e:[['mob',3000],['cap',-3000]]}]},
{id:'oj2-cr1',t:'Compte de résultats 1',src:'OJ farde 1, 2.2 exercice 1',ch:1,
 intro:`<p>Présentez le compte de résultats au 31/12/20N en classant les produits et les charges par nature :</p><ul><li>Ventes de marchandises : 2.400.000,00 €</li><li>Achats de marchandises : 1.100.000,00 €</li><li>Salaires et charges sociales : 863.000,00 €</li><li>Intérêts à payer sur emprunt : 65.000,00 €</li><li>Entretiens et réparations : 100.000,00 €</li><li>Assurances : 15.000,00 €</li><li>Loyers perçus : 20.000,00 €</li><li>Frais de publicité : 10.000,00 €</li><li>Impôts : 50.000,00 €</li></ul>`,
 open:{ventes:2400000,ach:1100000,rem:863000,int:65000,sbd:125000,apr:20000,imp:50000},ops:[]},
{id:'oj2-cr2',t:'Compte de résultats 2',src:'OJ farde 1, 2.2 exercice 2',ch:1,
 intro:`<p>Présentez le compte de résultats au 31/12/20N en classant les produits et les charges par nature :</p><ul><li>Ventes de produits finis : 700.000,00 €</li><li>Achats de matières premières : 500.000,00 €</li><li>Taxes : 10.000,00 €</li><li>Salaires et charges sociales : 65.000,00 €</li><li>Amortissements des machines de production : 55.000,00 €</li><li>Intérêts perçus sur un placement de trésorerie : 5.000,00 €</li><li>Loyers payés : 25.000,00 €</li><li>Fournitures consommées : 5.000,00 €</li><li>Frais de communication : 1.000,00 €</li><li>Intérêts payés sur emprunts : 50.000,00 €</li></ul>`,
 open:{ventes:700000,achmp:500000,aco:10000,rem:65000,amort:55000,pf:5000,sbd:31000,int:50000},ops:[]},
{id:'oj3-canard',t:'Le canard Laqué',src:'OJ farde 1, 3. exercice 1',ch:1,
 intro:`<p>Éléments du bilan au 01/01/20N du traiteur « Le canard Laqué » : immeuble 185.920,00 € ; dettes financières LT 74.368,00 € ; stock de matières premières 3.740,00 € ; compte courant bancaire 16.113,00 € ; dettes fournisseurs CT 18.170,00 € ; caisse 3.545,00 € ; machine 19.831,00 € ; matériel roulant 12.395,00 € ; capital : ?</p><ol><li>Facture au client Grossebouffe : 110 menus à 48,00 € = 5.280,00 €, 60 jours fin de mois.</li><li>Facture du fournisseur IBM, ordinateur : 2.200,00 €, 90 jours fin de mois.</li><li>Facture Gavagedoie, 5 kg de foie gras : 160,00 €, 30 jours fin de mois.</li><li>ECB du 1er remboursement de l’emprunt LT : 5.354,50 €, dont 4.957,87 € de capital et 396,63 € d’intérêts.</li><li>ECB : paiement du client Grossebouffe.</li><li>Facture de vente de la camionnette : 12.395,00 €, 90 jours fin de mois.</li><li>Facture Burotic, fournitures de bureau : 150,00 €, paiement cash au grand comptant.</li><li>Pièce de caisse : paiement de Burotic, 150,00 €.</li><li>Facture de téléphone Proximus : 380,00 €, 15 jours.</li><li>Facture Confi, confitures d’oignons et ingrédients : 850,00 €, 30 jours date facture.</li></ol><p>Sans TVA ni variation de stocks ; le résultat est entièrement reporté au passif.</p>`,
 open:{imm:185920,imo:19831,mr:12395,stmp:3740,ccb:16113,caisse:3545,cap:149006,dflt:74368,fourn:18170},
 ops:[{l:'Facture de vente à Grossebouffe : 5.280,00 €',e:[['cli',5280],['ventes',-5280]]},
      {l:'Facture IBM, ordinateur : 2.200,00 €',e:[['info',2200],['fourn',-2200]]},
      {l:'Facture Gavagedoie, foie gras : 160,00 €',e:[['achmp',160],['fourn',-160]]},
      {l:'Remboursement d’emprunt LT : 4.957,87 € de capital + 396,63 € d’intérêts',e:[['dflt',4957.87],['int',396.63],['ccb',-5354.5]]},
      {l:'Grossebouffe paie sur le CCB',e:[['ccb',5280],['cli',-5280]]},
      {l:'Facture de vente de la camionnette : 12.395,00 €',e:[['cli',12395],['mr',-12395]]},
      {l:'Facture Burotic, fournitures de bureau : 150,00 €',e:[['sbd',150],['fourn',-150]]},
      {l:'Paiement de Burotic par caisse',e:[['fourn',150],['caisse',-150]]},
      {l:'Facture Proximus, téléphone : 380,00 €',e:[['sbd',380],['fourn',-380]]},
      {l:'Facture Confi, ingrédients : 850,00 €',e:[['achmp',850],['fourn',-850]]}],
 qs:[{q:'Montant du capital au 01/01/20N ?',ans:149006,unit:'€',sol:'Total actif 241.544 − dettes (74.368 + 18.170 = 92.538) = 149.006 €.'}]}
];
/* Modèle calculé d'un dossier : comptes en T, balance, résultat, bilans. Toutes les corrections en découlent. */
const r2=x=>Math.round(x*100)/100;
const sumA=a=>r2(a.reduce((s,x)=>s+x,0));
const debNat=k=>['AI','AC','CH'].includes(ACC[k].cat);
const massOf=k=>{const c=ACC[k].cat;return c==='DLT'||c==='DCT'?'DET':c};
const CAT_ORDER=['AI','AC','CP','DLT','DCT','CH','PR'];
function wbModel(d){
  const keys=[],T={};const t=k=>{if(!T[k]){T[k]={d:[],c:[]};keys.push(k)}return T[k]};
  for(const k in d.open)(debNat(k)?t(k).d:t(k).c).push(d.open[k]);
  d.ops.forEach(o=>o.e.forEach(([k,v])=>(v>0?t(k).d:t(k).c).push(Math.abs(v))));
  keys.sort((a,b)=>CAT_ORDER.indexOf(ACC[a].cat)-CAT_ORDER.indexOf(ACC[b].cat));
  const bal={};keys.forEach(k=>{const td=sumA(T[k].d),tc=sumA(T[k].c);bal[k]={td,tc,sd:td>tc?r2(td-tc):0,sc:tc>td?r2(tc-td):0}});
  const ch=keys.filter(k=>ACC[k].cat==='CH'),pr=keys.filter(k=>ACC[k].cat==='PR');
  const totCH=sumA(ch.map(k=>bal[k].sd-bal[k].sc)),totPR=sumA(pr.map(k=>bal[k].sc-bal[k].sd)),resultat=r2(totPR-totCH);
  const bo={AI:{},AC:{},CP:{},DET:{}},bf={AI:{},AC:{},CP:{},DET:{}};
  for(const k in d.open)if(!['CH','PR'].includes(ACC[k].cat))bo[massOf(k)][k]=d.open[k];
  keys.forEach(k=>{if(['CH','PR'].includes(ACC[k].cat))return;const s=debNat(k)?bal[k].sd-bal[k].sc:bal[k].sc-bal[k].sd;if(Math.abs(s)>0.004)bf[massOf(k)][k]=r2(s)});
  if(d.ops.length&&(ch.length||pr.length))bf.CP.res=resultat;
  const crE={CH:{E:{},F:{},I:{}},PR:{E:{},F:{}}};
  ch.forEach(k=>crE.CH[ACC[k].sec][k]=r2(bal[k].sd-bal[k].sc));pr.forEach(k=>crE.PR[ACC[k].sec][k]=r2(bal[k].sc-bal[k].sd));
  return {keys,T,bal,ch,pr,totCH,totPR,resultat,bo,bf,crE};
}
