import type { Metadata } from "next";
import { pageMeta } from "../seo";
import { SiteHeader } from "../SiteHeader";
import { SiteFooter } from "../SiteFooter";
import { FloatingActions } from "../FloatingActions";
import "../termini-e-condizioni/terms.css";

export const metadata: Metadata = pageMeta({
  title: "Termini e condizioni per i partner | Sardinia Discovery Travels",
  description: "Termini e condizioni per i partner di Sardinia Discovery Travels.",
  path: "/termini-partner",
});

export default function PartnerTermsPage() {
  return (
    <>
      <SiteHeader />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main className="terms">
            <header className="terms-head">
              <h1>Termini e condizioni per i Partner</h1>
            </header>
            <div className="terms-layout">
              <nav className="terms-index" aria-label="In questa pagina">
                <a href="#oggetto">1. Oggetto</a>
                <a href="#durata">2. Durata</a>
                <a href="#prezzi">3. Prezzi</a>
                <a href="#validita">4. Validità</a>
                <a href="#pagamento">5. Pagamento</a>
                <a href="#cliente">6. Cancellazione cliente</a>
                <a href="#partner">7. Cancellazione partner</a>
                <a href="#meteo">8. Meteo</a>
                <a href="#interruzione">9. Interruzione</a>
                <a href="#requisiti">10. Requisiti</a>
                <a href="#legge">16. Legge</a>
                <a href="#da-completare">Da completare</a>
              </nav>
            <article className="terms-doc">
              <p className="terms-sign">Sardinia Discovery Travels</p>

              <h2 id="oggetto">1. Oggetto e parti</h2>
              <p>Questo accordo regola la collaborazione tra Sardinia Discovery Travels di Alias Claudio (P.IVA 03012880906, Via Giovanni XXIII 2/a, 07029 Tempio Pausania – SS), di seguito &quot;Agenzia&quot;, e il fornitore che compila e invia il modulo, di seguito &quot;Partner&quot;.</p>
              <p>Il Partner fornisce i servizi e le esperienze descritti nel modulo. L&apos;Agenzia li promuove e li vende ai propri clienti, da soli o all&apos;interno di pacchetti.</p>

              <h2 id="durata">2. Durata e rinnovo della collaborazione</h2>
              <p>La collaborazione inizia dal momento in cui l&apos;Agenzia accetta il modulo e termina il 31 dicembre dell&apos;anno di riferimento, in linea con la validità dei prezzi.</p>
              <p>Tra 2 e 4 settimane prima della scadenza, l&apos;Agenzia invia al Partner un&apos;email per il rinnovo. La collaborazione si rinnova solo con la conferma scritta del Partner, così il rinnovo resta documentato per iscritto.</p>

              <h2 id="prezzi">3. Prezzi netti e ricarico dell&apos;Agenzia</h2>
              <p>I prezzi indicati dal Partner nel modulo sono prezzi netti, IVA inclusa se dovuta, cioè l&apos;importo totale che il Partner riceve per ogni servizio.</p>
              <p>L&apos;Agenzia rivende i servizi applicando un proprio ricarico, che stabilisce liberamente ma che in ogni caso non supera mai il 50% del prezzo netto del Partner. Il prezzo finale pagato dal cliente all&apos;Agenzia non modifica l&apos;importo dovuto al Partner.</p>

              <h2 id="validita">4. Validità dei prezzi</h2>
              <p>I prezzi comunicati dal Partner all&apos;Agenzia valgono per l&apos;intero anno solare di riferimento, dal 1° gennaio al 31 dicembre.</p>
              <p>Una volta inviato il modulo, i prezzi sono confermati e non possono essere modificati per tutto l&apos;anno.</p>
              <p>In caso di emergenza che renda necessaria una modifica, il Partner deve comunicarla all&apos;Agenzia il prima possibile. La richiesta verrà valutata insieme e l&apos;eventuale modifica sarà valida solo dopo l&apos;approvazione scritta dell&apos;Agenzia.</p>

              <h2 id="pagamento">5. Pagamento</h2>
              <p>I pagamenti tra l&apos;Agenzia e il Partner avvengono esclusivamente tramite bonifico bancario, secondo una delle seguenti modalità. Le tempistiche variano in base alla modalità scelta.</p>
              <h3>5.1 Caparra più saldo.</h3>
              <p>La caparra [confirmatoria / acconto: da definire] viene versata alla conferma della prenotazione, e il Partner la riceve entro un massimo di 15 giorni. Il saldo viene versato alla scadenza del periodo di cancellazione gratuita previsto per il servizio.</p>
              <p>Esempi:</p>
              <ul>
                <li>Se la cancellazione gratuita è possibile fino a 7 giorni prima del servizio, il saldo viene versato 7 giorni prima del servizio.</li>
                <li>Se la cancellazione gratuita è possibile fino a 48 ore prima, il saldo viene versato 48 ore prima.</li>
                <li>Se il servizio non prevede cancellazione gratuita, il saldo viene versato insieme alla caparra, alla conferma.</li>
              </ul>
              <h3>5.2 Pagamento totale anticipato.</h3>
              <p>L&apos;intero importo viene versato prima dell&apos;erogazione del servizio, [entro: da definire].</p>
              <h3>5.3 Pagamento su fattura.</h3>
              <p>Il Partner emette fattura e l&apos;Agenzia paga entro [__] giorni dalla data della fattura.</p>

              <h2 id="cliente">6. Cancellazione da parte del cliente</h2>
              <p>[Da definire: fino a quando è gratuita e cosa trattiene il Partner dopo quella data.]</p>

              <h2 id="partner">7. Cancellazione da parte del Partner</h2>
              <p>Il Partner può annullare un servizio confermato solo per gravi motivi non dipendenti dalla sua volontà (per esempio un lutto, un allagamento o l&apos;inagibilità del locale, un incidente o una malattia grave).</p>
              <p>In questi casi il Partner avvisa subito l&apos;Agenzia e, a scelta dell&apos;Agenzia:</p>
              <ul>
                <li>offre un&apos;alternativa di pari livello (stesso tipo di servizio, qualità e prezzo, anche tramite un altro operatore), senza costi aggiuntivi per l&apos;Agenzia; oppure</li>
                <li>rimborsa integralmente gli importi già ricevuti, entro [__] giorni. Se il servizio è a fattura, l&apos;Agenzia non lo paga.</li>
              </ul>

              <h2 id="meteo">8. Meteo avverso e forza maggiore</h2>
              <p>Se le condizioni meteo o altre cause di forza maggiore rendono necessario annullare un servizio o un&apos;esperienza, si procede in uno di questi due modi:</p>
              <ul>
                <li>riprogrammazione a una nuova data, quando le condizioni permettono di svolgere l&apos;esperienza in sicurezza;</li>
                <li>rimborso, se la riprogrammazione non è possibile.</li>
              </ul>
              <p>In caso di rimborso:</p>
              <ul>
                <li>con caparra più saldo o pagamento totale anticipato, il Partner restituisce all&apos;Agenzia tutti gli importi già ricevuti, entro [__] giorni;</li>
                <li>con pagamento su fattura, l&apos;Agenzia non paga il servizio annullato, e se la fattura è già stata emessa il Partner emette una nota di credito.</li>
              </ul>
              <p>[Da definire: chi decide se le condizioni permettono l&apos;esperienza.]</p>
              <p>Il Partner comunica l&apos;annullamento all&apos;Agenzia il prima possibile, così che l&apos;Agenzia possa avvisare il cliente.</p>

              <h2 id="interruzione">9. Interruzione durante il servizio</h2>
              <p>Meteo che peggiora durante l&apos;esperienza. Se le condizioni meteo peggiorano mentre il servizio è in corso e il Partner, per motivi di sicurezza, deve interromperlo, il Partner propone la riprogrammazione della parte non svolta oppure restituisce la quota corrispondente alla parte non svolta. Se il servizio è a fattura, l&apos;Agenzia paga solo la parte svolta.</p>
              <p>Guasti tecnici e imprevisti del Partner (per esempio un guasto al motore della barca, un&apos;avaria al veicolo o l&apos;indisponibilità dell&apos;autista o della guida). Non sono considerati forza maggiore. Il Partner deve:</p>
              <ul>
                <li>fornire subito, dove possibile, un mezzo o un operatore sostitutivo di pari livello, a proprie spese;</li>
                <li>se non è possibile, restituire integralmente quanto ricevuto per il servizio non svolto o interrotto (oppure non fatturarlo, se il servizio è a fattura);</li>
                <li>farsi carico degli eventuali costi aggiuntivi sostenuti dall&apos;Agenzia per assistere il cliente (per esempio un transfer di rientro).</li>
              </ul>
              <p>In ogni caso il Partner avvisa immediatamente l&apos;Agenzia.</p>

              <h2 id="requisiti">10. Requisiti del Partner</h2>
              <p>Il Partner dichiara di possedere tutte le licenze, autorizzazioni, abilitazioni e iscrizioni necessarie per svolgere la propria attività, e di avere un&apos;assicurazione di responsabilità civile valida per i servizi offerti. Il Partner si impegna a mantenerle per tutta la durata della collaborazione, a mostrarle all&apos;Agenzia su richiesta e a comunicare subito qualsiasi scadenza, sospensione o modifica.</p>
              <p>Il Partner è responsabile dei servizi che svolge, del proprio personale e dei propri mezzi, e tiene l&apos;Agenzia indenne da danni e richieste dei clienti causati da suoi errori o mancanze.</p>

              <h2>11. Correttezza delle informazioni e qualità del servizio</h2>
              <p>Il Partner garantisce che le informazioni inserite nel modulo (servizi, durata, cosa è incluso, prezzi, foto) sono vere e aggiornate, e che il servizio svolto corrisponde a quanto descritto. Il Partner comunica subito all&apos;Agenzia qualsiasi cambiamento.</p>

              <h2>12. Clienti dell&apos;Agenzia (divieto di scavalcamento)</h2>
              <p>I clienti presentati dall&apos;Agenzia restano clienti dell&apos;Agenzia. Durante la collaborazione e per i 12 mesi successivi alla sua fine, il Partner si impegna a:</p>
              <ul>
                <li>non proporre né vendere direttamente ai clienti portati dall&apos;Agenzia, per lo stesso servizio o per servizi futuri, senza passare dall&apos;Agenzia;</li>
                <li>non offrire a questi clienti prezzi o condizioni migliori di quelli applicati tramite l&apos;Agenzia;</li>
                <li>non usare i contatti dei clienti ricevuti dall&apos;Agenzia per scopi propri (pubblicità, newsletter, social).</li>
              </ul>
              <p>Se è il cliente a contattare direttamente il Partner per un nuovo servizio, il Partner informa l&apos;Agenzia, e la prenotazione passa dall&apos;Agenzia.</p>
              <p>In caso di violazione, l&apos;Agenzia ha il diritto di chiudere immediatamente la collaborazione.</p>

              <h2>13. Foto e contenuti</h2>
              <p>Inviando foto, video, testi, loghi e descrizioni tramite il modulo, il Partner autorizza l&apos;Agenzia a utilizzarli gratuitamente per promuovere e vendere i servizi del Partner: sul sito, sui social, nei materiali pubblicitari e sulle piattaforme di vendita dell&apos;Agenzia.</p>
              <p>Il Partner dichiara di essere titolare dei diritti sui contenuti inviati, oppure di avere l&apos;autorizzazione a cederli, e che le persone riconoscibili nelle foto hanno dato il loro consenso.</p>
              <p>L&apos;Agenzia può adattare i contenuti (ritagli, formati, traduzioni) senza alterarne il significato.</p>
              <p>L&apos;autorizzazione resta valida per tutta la durata della collaborazione. Alla sua fine, l&apos;Agenzia smette di usare i contenuti nei nuovi materiali.</p>

              <h2>14. Privacy</h2>
              <p>L&apos;Agenzia tratta i dati del Partner raccolti con il modulo solo per gestire la collaborazione, nel rispetto del Regolamento UE 2016/679 (GDPR).</p>
              <p>I dati dei clienti che l&apos;Agenzia comunica al Partner possono essere usati solo per svolgere il servizio prenotato. Il Partner li tratta in modo riservato e sicuro, non li cede a terzi e non li usa per scopi propri.</p>
              <p>Per i dati dei clienti ricevuti dall&apos;Agenzia, il Partner agisce come titolare autonomo del trattamento ed è direttamente responsabile del rispetto del GDPR.</p>

              <h2>15. Chiusura anticipata della collaborazione</h2>
              <p>Ciascuna parte può chiudere la collaborazione prima della scadenza con un preavviso scritto di 3 mesi. Le prenotazioni già confermate restano valide e devono essere svolte alle condizioni concordate.</p>
              <p>L&apos;Agenzia può chiudere la collaborazione immediatamente, senza preavviso, in caso di gravi mancanze del Partner: servizi non svolti, mancanza di licenze o di assicurazione, comportamenti scorretti verso i clienti, o violazione del divieto di scavalcamento.</p>

              <h2 id="legge">16. Legge applicabile e foro competente</h2>
              <p>La collaborazione è regolata dalla legge italiana. Per qualsiasi controversia è competente in via esclusiva il Foro di Tempio Pausania.</p>

              <h2>17. Diritto di rivalsa dell&apos;Agenzia</h2>
              <p>Se l&apos;Agenzia deve rimborsare, indennizzare o risarcire un cliente per un inadempimento, un errore o una mancanza del Partner, il Partner restituisce all&apos;Agenzia l&apos;intera somma, comprese le eventuali spese sostenute, entro [__] giorni dalla richiesta scritta, come previsto anche dal Codice del Turismo (D.Lgs. 79/2011).</p>

              <h2>18. Reclami dei clienti</h2>
              <p>Il Partner informa subito l&apos;Agenzia di qualsiasi reclamo o contestazione ricevuta da un cliente dell&apos;Agenzia, collabora fornendo le informazioni necessarie per risolverlo, e non concorda rimborsi o risarcimenti direttamente con il cliente senza l&apos;accordo dell&apos;Agenzia.</p>

              <h2>19. Riservatezza</h2>
              <p>Il Partner mantiene riservate le informazioni ricevute durante la collaborazione (prezzi di vendita, ricarico applicato, dati dei clienti, informazioni commerciali e organizzative dell&apos;Agenzia), anche dopo la fine della collaborazione.</p>

              <h2>20. Obblighi fiscali e di sicurezza</h2>
              <p>Il Partner è l&apos;unico responsabile dei propri obblighi fiscali e contributivi, della fatturazione elettronica, della sicurezza e della formazione del proprio personale (D.Lgs. 81/2008) e del rispetto delle norme del proprio settore.</p>

              <h2>21. Comunicazioni</h2>
              <p>Le comunicazioni ufficiali tra le parti sono valide solo se fatte per iscritto, via email o PEC, agli indirizzi indicati nel modulo dal Partner e a quelli dell&apos;Agenzia (<a href="mailto:info@sardiniadiscoverytravels.com">info@sardiniadiscoverytravels.com</a> – PEC <a href="mailto:claudioalias@pec.it">claudioalias@pec.it</a>).</p>

              <h2>22. Modifiche dei termini</h2>
              <p>L&apos;Agenzia può aggiornare questi termini comunicandolo per iscritto al Partner. Le modifiche valgono dal rinnovo successivo della collaborazione. Le prenotazioni già confermate restano regolate dai termini in vigore al momento della conferma.</p>

              <h2 id="da-completare">Informazioni da completare</h2>
              <h3>1. Punto 5.1 – Tipo di caparra (confermatoria o acconto)</h3>
              <p className="terms-fill">Per entrambe: 30% del costo totale.</p>
              <h3>2. Punto 5.2 – Entro quando si paga il pagamento totale anticipato</h3>
              <p className="terms-fill">Entro 24 ore dall’inizio del servizio.</p>
              <h3>3. Punto 5.3 – Entro quanti giorni dalla data fattura si paga</h3>
              <p className="terms-fill">7 \15 giorni \ a discrezione del fornitore.</p>
              <h3>4. Punto 6 – Cancellazione da parte del cliente: fino a quando è gratuita e cosa trattiene il Partner dopo quella data</h3>
              <p className="terms-fill">Sardinia Discovery Travels ha diritto a cancellazione gratuita entro i 7 giorni. Sotto i 7 giorni, il partner ha diritto alla ritenuta totale dell’acconto o, al 30% del totale versato.</p>
              <h3>5. Punto 7 – Entro quanti giorni il Partner rimborsa</h3>
              <p className="terms-fill">Entro 7 giorni (successivi alla cancellazione)</p>
              <h3>6. Punto 8 – Entro quanti giorni il Partner restituisce gli importi</h3>
              <p className="terms-fill">Entro 7 giorni (successivi alla cancellazione)</p>
              <h3>7. Punto 8 – Chi decide se le condizioni meteo permettono l&apos;esperienza</h3>
              <p className="terms-fill">Il fornitore.</p>
              <h3>8. Punto 17 – Entro quanti giorni il Partner restituisce la somma (rivalsa)</h3>
              <p className="terms-fill">Entro 7.</p>
            </article>
            </div>
          </main>
          <SiteFooter />
        </div>
      </div>
      <FloatingActions />
    </>
  );
}
