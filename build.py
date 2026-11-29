"""Assemble src/template.html + src/data/*.js en un seul index.html autonome.
Usage : python3 build.py"""
import json, re, os
ROOT=os.path.dirname(os.path.abspath(__file__))
D=os.path.join(ROOT,'src','data')
NLIRR = """dragen|droeg|droegen|gedragen|porter
laten|liet|lieten|gelaten|laisser
slapen|sliep|sliepen|geslapen|dormir
vallen|viel|vielen|gevallen (z)|tomber
hangen|hing|hingen|gehangen|pendre
vangen|ving|vingen|gevangen|attraper
gelden|gold|golden|gegolden|valoir
trekken|trok|trokken|getrokken|tirer, aller
vechten|vocht|vochten|gevochten|se battre
vertrekken|vertrok|vertrokken|vertrokken (z)|partir
zenden|zond|zonden|gezonden|envoyer
zwemmen|zwom|zwommen|gezwommen|nager
brengen|bracht|brachten|gebracht|apporter
denken|dacht|dachten|gedacht|penser
eten|at|aten|gegeten|manger
geven|gaf|gaven|gegeven|donner
lezen|las|lazen|gelezen|lire
meten|mat|maten|gemeten|mesurer
vergeten|vergat|vergaten|vergeten (h/z)|oublier
breken|brak|braken|gebroken|casser
nemen|nam|namen|genomen|prendre
spreken|sprak|spraken|gesproken|parler
stelen|stal|stalen|gestolen|voler (qqch)
helpen|hielp|hielpen|geholpen|aider
sterven|stierf|stierven|gestorven (z)|mourir
werven|wierf|wierven|geworven|recruter
beginnen|begon|begonnen|begonnen (z)|commencer
drinken|dronk|dronken|gedronken|boire
dwingen|dwong|dwongen|gedwongen|forcer
schrikken|schrok|schrokken|geschrokken|s'effrayer
springen|sprong|sprongen|gesprongen (h/z)|sauter
vinden|vond|vonden|gevonden|trouver
winnen|won|wonnen|gewonnen|gagner
zingen|zong|zongen|gezongen|chanter
liggen|lag|lagen|gelegen|être couché
zitten|zat|zaten|gezeten|être assis
bieden|bood|boden|geboden|offrir
genieten|genoot|genoten|genoten|profiter (de)
kiezen|koos|kozen|gekozen|choisir
liegen|loog|logen|gelogen|mentir
verbieden|verbood|verboden|verboden|interdire
vliegen|vloog|vlogen|gevlogen|voler (air)
verliezen|verloor|verloren|verloren|perdre
begrijpen|begreep|begrepen|begrepen|comprendre
blijven|bleef|bleven|gebleven (z)|rester
kijken|keek|keken|gekeken|regarder
krijgen|kreeg|kregen|gekregen|recevoir
lijken|leek|leken|geleken|paraître
rijden|reed|reden|gereden (h/z)|rouler, conduire
schrijven|schreef|schreven|geschreven|écrire
stijgen|steeg|stegen|gestegen (h/z)|augmenter
verdwijnen|verdween|verdwenen|verdwenen (z)|disparaître
vergelijken|vergeleek|vergeleken|vergeleken|comparer
worden|werd|werden|geworden (z)|devenir
lopen|liep|liepen|gelopen|courir
roepen|riep|riepen|geroepen|crier, appeler
bezoeken|bezocht|bezochten|bezocht|visiter
zoeken|zocht|zochten|gezocht|chercher
houden|hield|hielden|gehouden|tenir (van : aimer)
sluiten|sloot|sloten|gesloten|fermer
besluiten|besloot|besloten|besloten|décider
kopen|kocht|kochten|gekocht|acheter
verkopen|verkocht|verkochten|verkocht|vendre
lachen|lachte|lachten|gelachen|rire
vragen|vroeg|vroegen|gevraagd|demander
zeggen|zei|zeiden|gezegd|dire
komen|kwam|kwamen|gekomen (z)|venir
kunnen|kon|konden|(gekund)|pouvoir (capacité)
mogen|mocht|mochten|(gemogen)|pouvoir (permission)
hebben|had|hadden|gehad|avoir
zijn|was|waren|geweest (z)|être
zien|zag|zagen|gezien|voir
doen|deed|deden|gedaan|faire
staan|stond|stonden|gestaan|être debout
gaan|ging|gingen|gegaan (z)|aller
weten|wist|wisten|geweten|savoir"""
NLVOC = """les notes (de cours)|de aantekening (mv: aantekeningen)|= de notitie
présent ≠ absent|aanwezig ≠ afwezig|
la géographie|de aardrijkskunde|
l'année académique|het academiejaar|
être diplômé|afstuderen|studeerde af, is afgestudeerd
le marché du travail|de arbeidsmarkt|
l'auditoire|de aula (mv: aula's)|
la bourse d'études|de studiebeurs|
le métier|het beroep|een beroep uitoefenen
le cours particulier|de bijles (mv: bijlessen)|
doubler une année|blijven zitten|Ik ben vorig jaar blijven zitten.
étudier beaucoup, bûcher|blokken|blokte, heeft geblokt
le blocus|de blokperiode|
la comptabilité|de boekhouding|
l'étranger|het buitenland|in het buitenland studeren
le commerce extérieur|de buitenlandse handel|
être recalé|zakken / buizen|Ik ben voor statistiek gebuisd.
le diplôme|het diploma (mv: diploma's)|een diploma behalen
le professeur (haute école)|de docent (mv: docenten)|
l'examen oral|het mondeling examen|het schriftelijk examen = écrit
l'examen de 2e session|het herexamen|
passer des examens|examens afleggen|legde af, heeft afgelegd
faire la fête|fuiven|de fuif = la soirée
la mémoire|het geheugen|
l'histoire|de geschiedenis|
répéter|herhalen|herhaalde, heeft herhaald
la haute école|de hogeschool|Ik studeer aan de hogeschool Ephec.
le chapitre|het hoofdstuk (mv: hoofdstukken)|
les devoirs|het huiswerk|singulier en néerlandais !
être en première année|in het eerste jaar zitten|
l'informatique|de informatica|
la table des matières|de inhoudstafel|
le minerval|het inschrijvingsgeld|
le jobiste|de jobstudent|
la connaissance de base|de basiskennis|"""
def cards_nl_irr():
    out=[]
    for l in NLIRR.strip().splitlines():
        i,o,op,pp,fr=l.split('|')
        out.append({'f':i,'b':f'{o} / {op} — {pp}','x':fr})
    return out
def cards_vocab():
    out=[]
    for l in NLVOC.strip().splitlines():
        fr,nl,x=l.split('|')
        out.append({'f':fr,'b':nl,'x':x})
    return out
def cards_en():
    data=json.load(open(os.path.join(D,'en_irr.json'),encoding='utf-8'))
    return [{'f':'to '+v,'b':f'{p} — {pp}','x':fr} for v,p,pp,fr in data]
d = '\n'.join(open(os.path.join(D,f),encoding='utf-8').read() for f in ['compta.js','maths.js','langues.js','fiches.js','ateliers.js'])
d = d.replace("cards:'NLIRR'","cards:"+json.dumps(cards_nl_irr(),ensure_ascii=False))
d = d.replace("cards:'NLVOC'","cards:"+json.dumps(cards_vocab(),ensure_ascii=False))
d = d.replace("cards:'ENIRR'","cards:"+json.dumps(cards_en(),ensure_ascii=False))
d += "\nconst C=[COMPTA,MATHS,NL,EN];\n"
t = open(os.path.join(ROOT,'src','template.html'),encoding='utf-8').read()
out = t.replace('__DATA__', d)
out = out.replace('__ATELIERS__', open(os.path.join(ROOT,'src','ateliers-moteur.js'),encoding='utf-8').read())
import datetime
out = out.replace('__VERSION__', 'v'+datetime.datetime.now(__import__('zoneinfo').ZoneInfo('Europe/Brussels')).strftime('%d/%m %Hh%M'))
open(os.path.join(ROOT,'index.html'),'w',encoding='utf-8').write(out)
# extract script for syntax check
s = out.split('<script>')[-1].split('</script>')[0]
open(os.path.join(ROOT,'tools','_script.js'),'w',encoding='utf-8').write(s)
print('index.html construit :',len(out),'octets')

# ---------- app installable (PWA) : manifeste + service worker hors ligne ----------
import hashlib
manifest = {
  "name": "Étude EPHEC Bloc 1", "short_name": "Étude EPHEC", "lang": "fr",
  "description": "Fiches, exercices, quiz et révision espacée pour la compta, les maths financières, le néerlandais et l'anglais.",
  "start_url": "./#aujourdhui", "scope": "./", "display": "standalone",
  "background_color": "#f5f5f7", "theme_color": "#5856d6",
  "icons": [
    {"src": "icons/icon-192.png", "sizes": "192x192", "type": "image/png"},
    {"src": "icons/icon-512.png", "sizes": "512x512", "type": "image/png"},
    {"src": "icons/icon-maskable-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable"}]}
open(os.path.join(ROOT,'manifest.webmanifest'),'w',encoding='utf-8').write(json.dumps(manifest,ensure_ascii=False,indent=1))
version = hashlib.sha1(out.encode('utf-8')).hexdigest()[:10]
sw = open(os.path.join(ROOT,'src','sw.js'),encoding='utf-8').read().replace('__VERSION__',version)
open(os.path.join(ROOT,'sw.js'),'w',encoding='utf-8').write(sw)
print('sw.js version',version)
